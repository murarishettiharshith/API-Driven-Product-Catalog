import React from 'react'

function FilterPanel({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  priceRange,
  onPriceChange
}) {
  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      
      <div className="filter-section">
        <h4>Category</h4>
        <div className="category-list">
          <label className="filter-item">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={(e) => onCategoryChange(e.target.value)}
            />
            <span>All Categories</span>
          </label>
          
          {categories.map(category => (
            <label key={category} className="filter-item">
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={(e) => onCategoryChange(e.target.value)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-inputs">
          <input
            type="number"
            min="0"
            value={priceRange[0]}
            onChange={(e) => onPriceChange([Math.max(0, parseInt(e.target.value) || 0), priceRange[1]])}
            placeholder="Min"
            className="price-input"
          />
          <span>-</span>
          <input
            type="number"
            min="0"
            value={priceRange[1]}
            onChange={(e) => onPriceChange([priceRange[0], Math.max(priceRange[0], parseInt(e.target.value) || 1000)])}
            placeholder="Max"
            className="price-input"
          />
        </div>
        <div className="price-display">
          ${priceRange[0]} - ${priceRange[1]}
        </div>
        
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange[1]}
          onChange={(e) => onPriceChange([priceRange[0], parseInt(e.target.value)])}
          className="price-slider"
        />
      </div>
    </div>
  )
}

export default FilterPanel
