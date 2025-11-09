import client from './client'
import axios from 'axios'

const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://127.0.0.1:8000'

// Login: supports multiple backend responses.
// - If backend returns { access, refresh } (JWT), store them.
// - If backend returns { token } or { key } (DRF Token), store in auth_token.
export async function login(username: string, password: string) {
  // Backend exposes JWT obtain pair at /api/auth/token/
  // Accept either JWT pair ({ access, refresh }) or legacy DRF token ({ token } / { key })
  try {
    const res = await axios.post(`${API_BASE}/api/auth/token/`, { username, password })
    const data = res.data
    if (data.access && data.refresh) {
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
    } else if (data.token || data.key) {
      localStorage.setItem('auth_token', data.token ?? data.key)
    }
    return data
  } catch (err: any) {
    // Try to extract meaningful error message from backend
    const msg = err?.response?.data?.detail || err?.response?.data?.non_field_errors?.[0] || err?.response?.data || err?.message || 'Login failed'
    throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg))
  }
}

export async function refreshToken() {
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) throw new Error('No refresh token')
  try {
    const res = await axios.post(`${API_BASE}/api/auth/token/refresh/`, { refresh })
    const data = res.data
    if (data.access) {
      localStorage.setItem('access_token', data.access)
      return data.access
    }
    throw new Error('Refresh failed')
  } catch (err) {
    // Clear tokens on refresh failure
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('auth_token')
    throw err
  }
}

export async function logout() {
  try {
    await client.post('/api/auth/logout/')
  } catch (err) {
    // ignore
  }
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('auth_token')
  return { ok: true }
}

export async function getCurrentUser() {
  // Prefer the users/me endpoint per backend README
  try {
    const res = await client.get('/api/users/me/')
    return res.data
  } catch (err) {
    // Fallback to older auth/user endpoint if present
    const res = await client.get('/api/auth/user/')
    return res.data
  }
}

