import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-banner">
      <h1>Welcome to ShopZone</h1>
      <p>Best deals, fastest checkout, no page reloads. Ever.</p>
      <Link to="/shop" className="cta-btn">Start Shopping</Link>
    </div>
  )
}

export default Home
