import { useContext } from "react"
import { ThemeContext } from "../two/Two"

const Button = ({ toggleTheme }) => {
    const theme = useContext(ThemeContext);
  return (
    <button className={"button-" + theme} onClick={() => toggleTheme()}>Toggle</button>
  )
}

export default Button