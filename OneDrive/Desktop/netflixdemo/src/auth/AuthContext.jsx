import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { clearSession, getSession, login, signup } from './authStorage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [bootstrapped, setBootstrapped] = useState(false)

  useEffect(() => {
    const session = getSession()
    if (session?.username) setUser({ username: session.username })
    setBootstrapped(true)
  }, [])

  const value = useMemo(() => {
    return {
      user,
      bootstrapped,
      async signup({ username, password }) {
        const res = await signup({ username, password })
        setUser(res.user)
        return res.user
      },
      async login({ username, password }) {
        const res = await login({ username, password })
        setUser(res.user)
        return res.user
      },
      logout() {
        clearSession()
        setUser(null)
      },
    }
  }, [user, bootstrapped])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

