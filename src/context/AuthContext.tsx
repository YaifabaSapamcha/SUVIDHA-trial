import React, { createContext, useContext, useState, useCallback } from 'react'

interface AuthState {
  isAuthenticated: boolean
  consumerId: string | null
  isAdmin: boolean
}

interface AuthContextValue extends AuthState {
  login: (consumerId: string, otp?: string) => void
  loginAdmin: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    consumerId: null,
    isAdmin: false,
  })

  const login = useCallback((consumerId: string) => {
    setState({ isAuthenticated: true, consumerId, isAdmin: false })
  }, [])

  const loginAdmin = useCallback(() => {
    setState({ isAuthenticated: true, consumerId: null, isAdmin: true })
  }, [])

  const logout = useCallback(() => {
    setState({ isAuthenticated: false, consumerId: null, isAdmin: false })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
