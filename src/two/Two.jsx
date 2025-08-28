import { createContext, useState } from "react"
import Button from "./Button"

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext("light");

const Two = () => {
    const [theme, setTheme] = useState("light");

    const handleToggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }
    return (
        <ThemeContext.Provider value={theme}>
            <Button toggleTheme={handleToggleTheme} />
        </ThemeContext.Provider>
    )
}

export default Two