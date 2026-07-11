import { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function ProtectedRoute(props) {
  let auth = useContext(AuthContext)
  let location = useLocation()

  if (auth.isLoggedIn === false) {
    // login nahi hai to seedha /login route par bhej do, path save karke
    return <Navigate to="/login" replace={true} state={{ from: location.pathname }} />
  }

  return props.children
}

export default ProtectedRoute
