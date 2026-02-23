import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nr_user')) } catch { return null }
  })

  useEffect(() => {
    if (user) localStorage.setItem('nr_user', JSON.stringify(user))
    else localStorage.removeItem('nr_user')
  }, [user])

  function login(username, password, role) {
    if (!username.trim() || !password.trim()) return false
    setUser({ username: username.trim(), role, name: username.trim() })
    return true
  }

  function logout() { setUser(null) }

  function isAuthenticated() { return !!user }
  function isAdmin() { return user?.role === 'admin' }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
