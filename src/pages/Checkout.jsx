import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Checkout() {
  let cart = useContext(CartContext)

  return (
    <div className="checkout-box">
      <h2 className="section-title">Checkout</h2>
      <p>You are logged in as Guest. Here is your order summary:</p>

      <ul className="checkout-list">
        {cart.cartItems.map(function (item) {
          return (
            <li key={item.id}>
              {item.title} x {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
            </li>
          )
        })}
      </ul>

      <h3>Total: ${cart.getTotalPrice()}</h3>
      <button className="cta-btn">Place Order</button>
    </div>
  )
}

export default Checkout
