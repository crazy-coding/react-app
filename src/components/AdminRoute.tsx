import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const auth = useAuth()
  const loc = useLocation()
  if (auth.loading) return <div />
  if (!auth.isAuthenticated || !auth.isAdmin) {
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />
  }
  return <>{children}</>
}
