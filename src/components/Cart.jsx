import React from 'react'

function Cart({ cartItems, onRemove, onUpdateQuantity, onClear }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <p className="empty-cart-emoji">🛒</p>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img 
                src={item.image} 
                alt={item.title}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100'
                }}
              />
            </div>
            
            <div className="cart-item-info">
              <h4>{item.title}</h4>
              <p className="cart-item-price">${item.price.toFixed(2)} each</p>
            </div>

            <div className="cart-item-quantity">
              <button 
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="qty-btn"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                className="qty-input"
              />
              <button 
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="qty-btn"
              >
                +
              </button>
            </div>

            <div className="cart-item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            <button 
              onClick={() => onRemove(item.id)}
              className="remove-btn"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>$10.00</span>
        </div>
        <div className="summary-row">
          <span>Tax:</span>
          <span>${(total * 0.1).toFixed(2)}</span>
        </div>
        <div className="summary-row total-row">
          <span>Total:</span>
          <span>${(total + 10 + total * 0.1).toFixed(2)}</span>
        </div>
      </div>

      <div className="cart-actions">
        <button 
          className="checkout-btn"
          onClick={() => alert('Checkout functionality would be implemented here!')}
        >
          Proceed to Checkout
        </button>
        <button 
          className="clear-cart-btn"
          onClick={onClear}
        >
          Clear Cart
        </button>
      </div>
    </div>
  )
}

export default Cart
