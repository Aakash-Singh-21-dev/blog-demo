import { createContext, useContext, useState, useEffect } from 'react'
import {
  checkSession,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
} from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // When the app first loads, ask PHP if we're still logged in
  useEffect(() => {
    checkSession().then((data) => {
      if (data.logged_in) setUser(data.user)
      setLoading(false)
    })
  }, [])

  async function login(email, password) {
    const data = await apiLogin(email, password)
    if (data.success) setUser(data.user)
    return data
  }

  async function logout() {
    await apiLogout()
    setUser(null)
  }

  async function register(name, email, password) {
  const data = await apiRegister(name, email, password)
  if (data.success) setUser(data.user)
  return data
}

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}