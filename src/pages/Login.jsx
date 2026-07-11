import { useContext } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function Login() {
  let auth = useContext(AuthContext)
  let navigate = useNavigate()
  let location = useLocation()

  function handleGuestLogin() {
    auth.loginAsGuest()
    // agar checkout se redirect hoke aaye the to wapas checkout bhej do
    let redirectTo = location.state && location.state.from ? location.state.from : '/'
    navigate(redirectTo)
  }

  return (
    <div className="login-box">
      <h2 className="section-title">Login</h2>
      <p>No real account needed for this demo.</p>
      <button onClick={handleGuestLogin} className="cta-btn">
        Login as Guest
      </button>
    </div>
  )
}

export default Login
