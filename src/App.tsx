import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import { products } from './data/product'
import { useState } from 'react'
import { Product } from './types'

function App() {
  const [cart, setCart] = useState<Product[]>([])
  const addToCart = (product: Product) => {
    const isProductInCart = cart.some(item => item.id === product.id);
    
    if (!isProductInCart) {
      setCart(prevCart => [...prevCart, product]);
    }
  }

  const removeFromCart = (product: Product) => {
    setCart(prevCart => prevCart.filter(item => item.id !== product.id))
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">Simple Cart</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/cart" 
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cart
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cartItems={cart} removeFromCart={removeFromCart} />} />
      </Routes>
    </div>
  )
}

export default App
