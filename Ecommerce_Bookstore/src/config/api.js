import axios from 'axios'

const rawApiUrl = (import.meta.env.VITE_API_URL || '/api').trim().replace(/\/+$/, '')
const API_BASE_URL =
  import.meta.env.PROD && /\.trycloudflare\.com/i.test(rawApiUrl)
    ? '/api'
    : /^https?:\/\//i.test(rawApiUrl) && !/\/api$/i.test(rawApiUrl)
      ? `${rawApiUrl}/api`
      : rawApiUrl

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/** Resolves stored upload paths against an absolute VITE_API_URL when configured. */
export function resolveImageUrl(image) {
  if (!image) return '/placeholder-book.svg'
  if (/^https?:\/\//i.test(image)) return image
  if (image.startsWith('/uploads') && /^https?:\/\//i.test(API_BASE_URL)) {
    const origin = API_BASE_URL.replace(/\/api$/i, '')
    return `${origin}${image}`
  }
  return image
}

export function formatCurrency(amount) {
  const num = Number(amount || 0)
  return `₱${num.toLocaleString('en-PH')}`
}

export function formatCategoryLabel(name) {
  return String(name || '')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

export function maskEmail(email) {
  const [name = '', domain = ''] = String(email || '').split('@')
  if (name.length <= 2) return `${name[0] || ''}***@${domain}`
  return `${name.slice(0, 2)}***@${domain}`
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config || {}
    const status = error.response?.status
    const method = String(config.method || '').toLowerCase()
    const isTransient = !status || status === 502 || status === 503 || status === 504 || status === 522 || status === 530

    if (method === 'get' && isTransient && (config.__retryCount || 0) < 3) {
      config.__retryCount = (config.__retryCount || 0) + 1
      await new Promise((resolve) => setTimeout(resolve, config.__retryCount * 1500))
      return api.request(config)
    }

    const isLoginRequest = config.url?.includes('/auth/login')
    if (status === 401 && !isLoginRequest) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
