/* eslint-disable react-refresh/only-export-components -- this file intentionally
   exports both the ThemeProvider component and the useTheme hook that other
   modules import; splitting them out is out of scope. Only affects dev HMR. */
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // Every visit starts in dark (Simon, 2026-12-02: "dark mode as the
  // standard always"). The switch still works while on the site, but the
  // choice is no longer remembered between visits.
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.add('dark')
    return 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

