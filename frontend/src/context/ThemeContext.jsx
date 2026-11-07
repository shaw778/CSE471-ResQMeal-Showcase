
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

// Theme Provider
export function ThemeProvider({ children }) {

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('resqmeal-theme')

    if (savedTheme) return savedTheme

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  // Apply theme globally
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Save manual theme selection
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'

    setTheme(newTheme)
    localStorage.setItem('resqmeal-theme', newTheme)
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: theme === 'dark',
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// Custom Theme Hook
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }

  return context
}
