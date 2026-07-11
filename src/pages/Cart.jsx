import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'

function Cart() {
  let cart = useContext(CartContext)

  if (cart.cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <p>Your cart is empty.</p>
        <Link to="/shop" className="cta-btn">Go to Shop</Link>
      </div>
    )
  }

  return (
    <div>
      <h2 className="section-title">Your Cart</h2>

      <div className="cart-list">
        {cart.cartItems.map(function (item) {
          return (
            <div className="cart-row" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-row-info">
                <h4>{item.title}</h4>
                <p>${item.price} x {item.quantity}</p>
              </div>

              <div className="qty-controls">
                <button onClick={function () { cart.decreaseQty(item.id) }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={function () { cart.increaseQty(item.id) }}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={function () { cart.removeFromCart(item.id) }}
              >
                Remove
              </button>
            </div>
          )
        })}
      </div>

      <div className="cart-total">
        <h3>Total: ${cart.getTotalPrice()}</h3>
        <Link to="/checkout" className="cta-btn">Proceed to Checkout</Link>
      </div>
    </div>
  )
}

export default Cart
