import { useContext } from "react"
import { ThemeContext } from "./ThemeProvider"

const Button = () => {
    const { theme, handleToggleTheme } = useContext(ThemeContext);
  return (
    <button className={"button-" + theme} onClick={() => handleToggleTheme()}>Toggle</button>
  )
}

export default Button