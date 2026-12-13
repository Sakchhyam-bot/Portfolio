import axios from 'axios'
import { clearTokens, getTokens, setTokens } from './tokens'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 60000,
})

// Attach the dashboard token when there is one.
api.interceptors.request.use((config) => {
  const { access } = getTokens()
  if (access) config.headers.Authorization = `Bearer ${access}`
  return config
})

// A static host answers unknown paths with the HTML page. Treat that as "no API".
function requireJson(response) {
  if (response.status !== 204 && typeof response.data !== 'object') {
    throw new Error('The API did not return JSON')
  }
  return response
}

// On an expired access token, refresh once and replay the request.
let refreshing = null
api.interceptors.response.use(requireJson, async (error) => {
  const { config, response } = error
  const { refresh } = getTokens()
  const isAuthCall = config?.url?.startsWith('/auth/token')
  if (response?.status !== 401 || !refresh || config._retried || isAuthCall) throw error

  config._retried = true
  try {
    refreshing ??= api.post('/auth/token/refresh/', { refresh }).finally(() => (refreshing = null))
    const { data } = await refreshing
    setTokens({ access: data.access, refresh })
    return api(config)
  } catch {
    clearTokens()
    throw error
  }
})

/** Turn any axios failure into one readable sentence. */
export function errorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error.response?.status === 429) return 'Too many requests. Please wait a while and try again.'
  if (error.code === 'ECONNABORTED' || !error.response) {
    return 'The server could not be reached. Check your connection and try again.'
  }
  return error.response.data?.detail || fallback
}

const all = (url, params) => api.get(url, { params: { page_size: 100, ...params } }).then((r) => r.data.results)

export const fetchSite = () => api.get('/site/').then((r) => r.data)
export const fetchProjects = () => all('/projects/')
export const fetchProject = (slug) => api.get(`/projects/${slug}/`).then((r) => r.data)
export const fetchCertificates = () => all('/certificates/')
export const sendMessage = (payload) => api.post('/contact/', payload).then((r) => r.data)

export const login = (credentials) => api.post('/auth/token/', credentials).then((r) => r.data)
export const fetchMessages = (page = 1) => api.get('/admin/messages/', { params: { page } }).then((r) => r.data)
export const fetchMessageStats = () => api.get('/admin/messages/stats/').then((r) => r.data)
export const setMessageRead = (id, is_read) =>
  api.patch(`/admin/messages/${id}/`, { is_read }).then((r) => r.data)
export const deleteMessage = (id) => api.delete(`/admin/messages/${id}/`)

export default api
