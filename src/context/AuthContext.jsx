import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider(props) {
  let [isLoggedIn, setIsLoggedIn] = useState(function () {
    let saved = localStorage.getItem('shopzone_auth')
    if (saved === 'true') {
      return true
    } else {
      return false
    }
  })

  useEffect(function () {
    localStorage.setItem('shopzone_auth', isLoggedIn)
  }, [isLoggedIn])

  function loginAsGuest() {
    setIsLoggedIn(true)
  }

  function logout() {
    setIsLoggedIn(false)
  }

  let value = {
    isLoggedIn: isLoggedIn,
    loginAsGuest: loginAsGuest,
    logout: logout
  }

  return (
    <AuthContext.Provider value={value}>
      {props.children}
    </AuthContext.Provider>
  )
}
