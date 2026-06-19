import React from 'react'

function ProductCard({ product, onAddToCart }) {
  const handleAddClick = () => {
    onAddToCart(product)
  }

  // Truncate description
  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + '...' : text
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200'
          }}
        />
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{truncateText(product.title, 50)}</h3>
        
        <p className="product-category">{product.category}</p>
        
        <p className="product-description">
          {truncateText(product.description, 80)}
        </p>
        
        <div className="product-rating">
          ⭐ {product.rating?.rate || 'N/A'} ({product.rating?.count || 0} reviews)
        </div>
      </div>

      <div className="product-footer">
        <div className="price">${product.price.toFixed(2)}</div>
        <button 
          className="add-to-cart-btn"
          onClick={handleAddClick}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
