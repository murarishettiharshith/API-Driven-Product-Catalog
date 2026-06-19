import React from 'react'
import ProductCard from './ProductCard'

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found. Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductList
