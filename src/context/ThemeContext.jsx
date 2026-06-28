import {createContext, useState} from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({children}) => {
  const [isDarkMode, setIsDarkMode] = useState(
    JSON.parse(localStorage.getItem('theme')) || false,
  )

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const updatedTheme = !prev
      localStorage.setItem('theme', JSON.stringify(updatedTheme))
      return updatedTheme
    })
  }

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeContext
