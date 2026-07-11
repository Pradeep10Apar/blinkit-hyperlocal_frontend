import { useState } from 'react'
import type { Product } from '../api/types'
import { useCart } from '../lib/CartContext'

export default function ProductCard({ p }: { p: Product }) {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAddToCart = async () => {
    try {
      setIsAdding(true)
      await addToCart(p.id, 1)
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 2000)
    } catch (error) {
      console.error('Failed to add to cart:', error)
      alert('Failed to add to cart. Please try again.')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="group rounded-xl border-2 border-gray-100 bg-white p-4 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all duration-300 cursor-pointer">
      {/* Product Image Placeholder */}
      <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg h-32 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
        <svg className="w-16 h-16 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      
      {/* Category Badge */}
      <div className="inline-block">
        <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
          {p.category || 'Uncategorized'}
        </span>
      </div>
      
      {/* Product Name */}
      <h3 className="mt-2 font-bold text-gray-900 line-clamp-2 group-hover:text-purple-600 transition-colors">
        {p.name}
      </h3>
      
      {/* Brand */}
      <div className="mt-1 flex items-center gap-1 text-sm text-gray-600">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
        {p.brand || 'No Brand'}
      </div>
      
      {/* Price and Status */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          ₹{p.price.toFixed(2)}
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
          p.active 
            ? 'text-green-700 bg-green-50' 
            : 'text-red-700 bg-red-50'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full ${
            p.active ? 'bg-green-500' : 'bg-red-500'
          }`} />
          {p.active ? 'In Stock' : 'Out of Stock'}
        </div>
      </div>
      
      {/* Add to Cart Button */}
      <button 
        onClick={handleAddToCart}
        disabled={isAdding || !p.active}
        className={`mt-3 w-full font-semibold py-2.5 rounded-lg transition-all duration-300 shadow-md flex items-center justify-center gap-2 ${
          showSuccess 
            ? 'bg-green-500 hover:bg-green-600 text-white' 
            : !p.active
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-700 hover:to-pink-600 hover:shadow-lg group-hover:scale-[1.02]'
        }`}
      >
        {isAdding ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Adding...
          </>
        ) : showSuccess ? (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Added!
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Add to Cart
          </>
        )}
      </button>
    </div>
  )
}
