import axios from 'axios'

const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://127.0.0.1:8000'

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Attach appropriate Authorization header.
// Prefer JWT access token (Bearer), fall back to DRF Token in `auth_token`.
client.interceptors.request.use((config) => {
  const access = localStorage.getItem('access_token')
  const authToken = localStorage.getItem('auth_token')
  if (access && config.headers) {
    config.headers.Authorization = `Bearer ${access}`
  } else if (authToken && config.headers) {
    config.headers.Authorization = `Token ${authToken}`
  }
  return config
})

// Response interceptor to try refreshing JWT access token on 401 responses.
let isRefreshing = false
let refreshPromise: Promise<string | null> | null = null

async function tryRefreshToken() {
  // If a refresh is already in progress, return the same promise
  if (refreshPromise) return refreshPromise

  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) return null

  isRefreshing = true
  // Use a plain axios instance to avoid interceptor loops
  refreshPromise = axios
    .post(`${API_BASE}/api/auth/token/refresh/`, { refresh })
    .then((res) => {
      const newAccess = res.data?.access ?? res.data?.token ?? null
      if (newAccess) {
        localStorage.setItem('access_token', newAccess)
        return newAccess
      }
      return null
    })
    .catch(() => null)
    .finally(() => {
      isRefreshing = false
      // allow next refresh to create a new promise
      refreshPromise = null
    })

  return refreshPromise
}

client.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config
    // If 401 and we haven't already retried, try refresh
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      const newAccess = await tryRefreshToken()
      if (newAccess) {
        // set header and retry original request
        originalRequest.headers = originalRequest.headers || {}
        originalRequest.headers.Authorization = `Bearer ${newAccess}`
        return client(originalRequest)
      }
    }
    return Promise.reject(error)
  }
)

export default client
