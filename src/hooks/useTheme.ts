import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/**
 * The initial class is applied by the inline script in index.html (before
 * paint, so there's no flash). This hook just reads it and keeps it in sync.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage blocked — the toggle still works for this visit */
    }
  }, [theme])

  // The command palette flips the class directly; follow it.
  useEffect(() => {
    const sync = () => setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    window.addEventListener('theme-change', sync)
    return () => window.removeEventListener('theme-change', sync)
  }, [])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  return { theme, toggle }
}
