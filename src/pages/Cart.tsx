import React from 'react'
import { Product } from '../types'

interface CartProps {
  cartItems: Product[]
  removeFromCart: (product: Product) => void
}

const Cart: React.FC<CartProps> = ({ cartItems, removeFromCart }) => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Cart Page
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-600 text-lg">
              Your cart is empty!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {product.description}
                    </p>
                    <span className="text-2xl font-bold text-blue-600">
                      ${product.price}
                    </span>
                  </div>
                  <div className="ml-6">
                    <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap" onClick={() => removeFromCart(product)}>
                      Remove from Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
