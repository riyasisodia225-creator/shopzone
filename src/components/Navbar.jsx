import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'
import { AuthContext } from '../context/AuthContext.jsx'

function Navbar() {
  let cart = useContext(CartContext)
  let auth = useContext(AuthContext)
  let count = cart.getTotalCount()

  return (
    <nav className="navbar">
      <Link to="/" className="logo">ShopZone</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart" className="cart-link">
          Cart
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>

        {auth.isLoggedIn ? (
          <span className="guest-tag">Hi, Guest</span>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
