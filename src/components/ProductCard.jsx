import { useState } from 'react'
import { Star, ShoppingCart, Tag, Package, ChevronLeft, ChevronRight } from 'lucide-react'

function ProductCard({ product, index }) {
  const [currentImage, setCurrentImage] = useState(0)

  const discountedPrice = Math.round(product.price * (1 - product.discountPercentage / 100))

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalf = rating % 1 >= 0.5

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)
      } else if (i === fullStars && hasHalf) {
        stars.push(<Star key={i} className="w-4 h-4 fill-amber-400/50 text-amber-400" />)
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-slate-300" />)
      }
    }
    return stars
  }

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 animate-slide-up overflow-hidden flex flex-col"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image Carousel */}
      <div className="relative bg-slate-100 h-56 group">
        <img
          src={product.images[currentImage]}
          alt={product.title}
          className="w-full h-full object-contain p-4"
          loading="lazy"
        />

        {product.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-700" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                    idx === currentImage ? 'bg-blue-600' : 'bg-slate-400/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}

        {/* Stock Badge */}
        {product.stock < 50 && (
          <div className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            Low Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h2 className="text-lg font-bold text-slate-900 line-clamp-2">{product.title}</h2>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-3">{product.description}</p>

        {/* Brand & Category */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            <Tag className="w-3 h-3" />
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            <Package className="w-3 h-3" />
            {product.category}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm font-medium text-slate-700">{product.rating}</span>
          <span className="text-xs text-slate-400">({product.stock} in stock)</span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-3 border-t border-slate-100">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-2xl font-bold text-slate-900">${discountedPrice}</span>
              {product.discountPercentage > 0 && (
                <span className="ml-2 text-sm text-slate-400 line-through">${product.price}</span>
              )}
            </div>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer">
              <ShoppingCart className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard