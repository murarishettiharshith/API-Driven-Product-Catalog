import React, { useState, useEffect } from 'react'
import axios from 'axios'
import ProductList from './components/ProductList'
import SearchBar from './components/SearchBar'
import FilterPanel from './components/FilterPanel'
import Cart from './components/Cart'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [cartItems, setCartItems] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showCart, setShowCart] = useState(false)
  const [categories, setCategories] = useState([])

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        // Using JSONPlaceholder or similar mock API
        const response = await axios.get('https://fakestoreapi.com/products')
        setProducts(response.data)
        
        // Extract unique categories
        const uniqueCategories = [...new Set(response.data.map(p => p.category))]
        setCategories(uniqueCategories)
        
        setFilteredProducts(response.data)
        setError(null)
      } catch (err) {
        setError('Failed to fetch products. Please try again later.')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filter products based on search, category, and price
  useEffect(() => {
    let filtered = products

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory, priceRange, products])

  // Add to cart
  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id)
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  // Remove from cart
  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId))
  }

  // Update quantity
  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  // Clear cart
  const handleClearCart = () => {
    setCartItems([])
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <h1>🛍️ Product Catalog</h1>
          </div>
          <button 
            className="cart-btn"
            onClick={() => setShowCart(!showCart)}
          >
            🛒 Cart ({cartItems.length})
          </button>
        </div>
      </header>

      <div className="container">
        {showCart ? (
          <Cart 
            cartItems={cartItems}
            onRemove={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onClear={handleClearCart}
          />
        ) : (
          <>
            <aside className="sidebar">
              <SearchBar 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
              <FilterPanel
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceChange={setPriceRange}
              />
            </aside>

            <main className="main-content">
              {loading && <div className="loading">Loading products...</div>}
              {error && <div className="error">{error}</div>}
              
              {!loading && !error && (
                <>
                  <div className="results-header">
                    <h2>Products ({filteredProducts.length})</h2>
                  </div>
                  <ProductList 
                    products={filteredProducts}
                    onAddToCart={handleAddToCart}
                  />
                </>
              )}
            </main>
          </>
        )}
      </div>

      <footer className="footer">
        <p>&copy; 2024 API-Driven Product Catalog. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
