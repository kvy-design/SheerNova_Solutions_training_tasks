import React, { createContext, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'
interface ThemeContextType {
    theme : Theme;
    themeToggole : () => void; 
}

export const ThemeSwitcher = createContext<ThemeContextType | null>(null)

interface ThemeProvideProp {
    children : ReactNode
}
export default function ThemeContext({children } : ThemeProvideProp) {
    const [theme,setTheme] = useState<Theme>('dark')
    const themeToggole = ()=>{
        const updateTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(updateTheme)
    }
  return (
    <div>
      <ThemeSwitcher.Provider value={{theme,themeToggole}}>
        {children}
      </ThemeSwitcher.Provider>
    </div>
  )
}
