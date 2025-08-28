import { useContext, useState } from "react"
import { ThemeContext } from "../one/One"

const Button = () => {
    const theme = useContext(ThemeContext);
    const [count, setCount] = useState(0);

  return (
    <button className={"button-" + theme} onClick={() => setCount(count + 1)}>
        Count is {count}
    </button>
  )
}

export default Button