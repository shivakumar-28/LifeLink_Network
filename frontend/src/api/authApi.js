import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

export const ACCESS_TOKEN_KEY = 'lifelink_access_token'
export const REFRESH_TOKEN_KEY = 'lifelink_refresh_token'
export const AUTH_STORAGE_KEY = 'lifelink_auth'

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access)
  if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export function isTokenExpired(token) {
  if (!token) return true
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    if (!payload?.exp) return true
    return Date.now() >= payload.exp * 1000 - 30_000
  } catch {
    return true
  }
}

const authClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

let refreshPromise = null
let onAuthFailure = null

export function setAuthFailureHandler(handler) {
  onAuthFailure = handler
}

async function refreshAccessToken() {
  const refresh = getRefreshToken()
  if (!refresh) {
    throw new Error('No refresh token')
  }

  const { data } = await axios.post(`${API_BASE_URL}/api/auth/token/refresh/`, { refresh })
  const nextAccess = data.access
  const nextRefresh = data.refresh || refresh
  setTokens({ access: nextAccess, refresh: nextRefresh })
  return nextAccess
}

export async function ensureValidAccessToken() {
  const access = getAccessToken()
  if (access && !isTokenExpired(access)) {
    return access
  }

  if (!refreshPromise) {
    refreshPromise = refreshAccessToken()
      .catch((error) => {
        clearTokens()
        onAuthFailure?.()
        throw error
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

authClient.interceptors.request.use(async (config) => {
  if (config.url?.includes('/auth/login') || config.url?.includes('/auth/register') || config.url?.includes('/auth/token/refresh/')) {
    return config
  }

  try {
    const token = await ensureValidAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    // Handled by response interceptor / auth failure handler
  }
  return config
})

authClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/token/refresh/') &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/register/')
    ) {
      originalRequest._retry = true
      try {
        const token = await ensureValidAccessToken()
        originalRequest.headers.Authorization = `Bearer ${token}`
        return authClient(originalRequest)
      } catch (refreshError) {
        clearTokens()
        onAuthFailure?.()
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

function formatAuthError(error) {
  const data = error.response?.data
  if (!data) {
    return error.message || 'Something went wrong. Please try again.'
  }
  if (typeof data.detail === 'string') return data.detail
  if (Array.isArray(data.non_field_errors) && data.non_field_errors[0]) {
    return data.non_field_errors[0]
  }
  if (data.email?.[0]) return data.email[0]
  if (data.password?.[0]) return data.password[0]
  if (data.name?.[0]) return data.name[0]
  if (typeof data === 'object') {
    const firstKey = Object.keys(data)[0]
    const firstValue = data[firstKey]
    if (Array.isArray(firstValue) && firstValue[0]) return firstValue[0]
    if (typeof firstValue === 'string') return firstValue
  }
  return 'Something went wrong. Please try again.'
}

export async function registerUser({ name, email, password }) {
  try {
    const { data } = await authClient.post('/api/auth/register/', { name, email, password })
    return { success: true, user: data.user, tokens: data.tokens, message: data.message }
  } catch (error) {
    return { success: false, error: formatAuthError(error), status: error.response?.status }
  }
}

export async function loginUser({ email, password }) {
  try {
    const { data } = await authClient.post('/api/auth/login/', { email, password })
    return { success: true, user: data.user, tokens: data.tokens }
  } catch (error) {
    const status = error.response?.status
    return {
      success: false,
      error: formatAuthError(error),
      status,
    }
  }
}

export async function logoutUser() {
  const refresh = getRefreshToken()
  if (!refresh) return { success: true }

  try {
    await authClient.post('/api/auth/logout/', { refresh })
    return { success: true }
  } catch {
    return { success: true }
  }
}

export async function fetchCurrentUser() {
  try {
    const { data } = await authClient.get('/api/auth/me/')
    return { success: true, user: data.user }
  } catch (error) {
    return { success: false, error: formatAuthError(error), status: error.response?.status }
  }
}

export { authClient, API_BASE_URL }
