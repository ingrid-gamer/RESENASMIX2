import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getMe, loginUser, refreshSession, registerUser, TOKEN_KEY, USER_KEY } from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem(USER_KEY) || 'null') } catch { return null }
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function restore() {
      const token = window.localStorage.getItem(TOKEN_KEY)
      if (!token) { if (active) setIsLoading(false); return }
      try {
        const session = await refreshSession()
        if (session?.token) {
          window.localStorage.setItem(TOKEN_KEY, session.token)
          window.localStorage.setItem(USER_KEY, JSON.stringify(session.user))
          if (active) setUser(session.user)
        } else if (active) {
          const current = await getMe()
          setUser(current)
        }
      } catch (error) {
        if (error.status === 401 || error.status === 403) {
          window.localStorage.removeItem(TOKEN_KEY)
          window.localStorage.removeItem(USER_KEY)
          if (active) setUser(null)
        }
      } finally { if (active) setIsLoading(false) }
    }
    restore()
    return () => { active = false }
  }, [])

  async function login(credentials) {
    const result = await loginUser(credentials)
    window.localStorage.setItem(TOKEN_KEY, result.token)
    window.localStorage.setItem(USER_KEY, JSON.stringify(result.user))
    setUser(result.user)
    return result.user
  }
  async function register(data) { return registerUser(data) }
  function logout() {
    window.localStorage.removeItem(TOKEN_KEY)
    window.localStorage.removeItem(USER_KEY)
    setUser(null)
  }
  const role = user?.rol || user?.role || ''
  const value = useMemo(() => ({
    user, isLoading, login, register, logout,
    isAdmin: role === 'ADMINISTRADOR' || role === 'ROLE_ADMIN',
    isVendedor: role === 'VENDEDOR' || role === 'ROLE_VENDEDOR',
    isCliente: role === 'CLIENTE' || role === 'ROLE_CLIENTE',
    role,
  }), [user, isLoading, role])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de AuthProvider')
  return context
}
