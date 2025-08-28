import { createContext } from "react"
import Button from "./Button"

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext("light");

const One = () => {
  return (
    <ThemeContext.Provider value="light">
      <Button />
    </ThemeContext.Provider>
  )
}

export default One