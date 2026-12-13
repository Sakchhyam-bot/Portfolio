import { useCallback, useState } from 'react'

const root = document.documentElement

export function useTheme() {
  const [theme, setTheme] = useState(root.dataset.theme || 'dark')

  const toggle = useCallback(() => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light'
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* private mode: the choice just lasts for this visit */
    }
    setTheme(next)
  }, [])

  return { theme, toggle }
}
