import { createContext, useMemo, useState, useCallback } from "react"

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext({
    theme: 'light',
    handleToggleTheme: null,
})

const ThemeProvider = ({ children}) => {

    const [theme, setTheme] = useState('light');

    const handleToggleTheme = () => {
        setTheme(t => t === 'light' ? 'dark' : 'light');
    }

    const toggleTheme = useCallback(() => {
        handleToggleTheme();
    }, [])

    const themeData = useMemo(() => ({
        theme,
        handleToggleTheme: toggleTheme
    }), [theme, toggleTheme])

  return (
    <ThemeContext.Provider value={themeData}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider