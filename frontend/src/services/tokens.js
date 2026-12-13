// Dashboard tokens live in sessionStorage: they survive a reload but are gone
// when the tab closes, and are never shared with other tabs.
const KEY = 'dashboard-tokens'

export function getTokens() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function setTokens(tokens) {
  sessionStorage.setItem(KEY, JSON.stringify(tokens))
}

export function clearTokens() {
  sessionStorage.removeItem(KEY)
}
