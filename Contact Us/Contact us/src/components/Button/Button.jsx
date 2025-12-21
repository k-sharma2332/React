import { MdMessage } from "react-icons/md";
import styles from "./Button.module.css";
const Button = (props) => {
  return (
    <div>
      <button className={styles.primary_btn}>

     {props.text}
     {props.icon}
      </button>
    </div>
  )
}

export default Button;
