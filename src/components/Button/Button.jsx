import "./Button.css"
const Button = ({title, color, action}) => {
    return(
        <button
            className="btn"
            style={{backgroundColor: color}}
            onClick={() => action()}
            type="button"
        >
            {title}
        </button>
    )
}
export default Button;