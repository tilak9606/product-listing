import { useState, useCallback, useRef, useEffect } from 'react'

const API_URL = 'https://api.freeapi.app/api/v1/public/randomproducts'

export function useFetchProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)

  const hasFetched = useRef(false)

  const fetchProducts = useCallback(async (pageNum = 1) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}?page=${pageNum}&limit=10`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch products')
      }

      setProducts(result.data.data)
      setPage(result.data.page)
      setTotalPages(result.data.totalPages)
      setTotalItems(result.data.totalItems)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true
      fetchProducts(1)
    }
  }, [fetchProducts])

  const goToPage = useCallback((pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      fetchProducts(pageNum)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [fetchProducts, totalPages])

  const refresh = useCallback(() => {
    fetchProducts(page)
  }, [fetchProducts, page])

  return {
    products,
    loading,
    error,
    page,
    totalPages,
    totalItems,
    goToPage,
    refresh,
  }
}