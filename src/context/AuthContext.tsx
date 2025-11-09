import React, { createContext, useContext, useEffect, useState } from 'react'
import * as authApi from '../api/auth'

type User = {
  id?: number
  username?: string
  email?: string
  is_staff?: boolean
  is_superuser?: boolean
  roles?: string[]
  groups?: any
}

type AuthContextValue = {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  isAuthenticated: boolean
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      const access = localStorage.getItem('access_token')
      const refresh = localStorage.getItem('refresh_token')
      const legacy = localStorage.getItem('auth_token')

      if (!access && refresh) {
        // try to refresh access with refresh token
        try {
          await authApi.refreshToken()
        } catch (err) {
          // refresh failed
          localStorage.removeItem('refresh_token')
          localStorage.removeItem('access_token')
        }
      }

      const tokenToCheck = localStorage.getItem('access_token') ?? legacy
      if (tokenToCheck) {
        try {
          const u = await authApi.getCurrentUser()
          setUser(u)
        } catch (err) {
          // invalid token
          localStorage.removeItem('auth_token')
          localStorage.removeItem('access_token')
          setUser(null)
        }
      }
      setLoading(false)
    }
    init()
  }, [])

  async function login(username: string, password: string) {
    const data = await authApi.login(username, password)
    // auth.login already stores tokens in localStorage (access/refresh or auth_token)
    try {
      const u = await authApi.getCurrentUser()
      setUser(u)
    } catch (err) {
      throw new Error('Login succeeded but fetching user failed')
    }
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch (err) {
      // ignore
    }
    // Clear all possible token storage slots
    localStorage.removeItem('auth_token')
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user, isAdmin: !!(user && (user.is_staff || (user as any).is_superuser || (user as any).roles?.includes('admin') || (user as any).groups?.includes?.('admins'))) }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
