import "./SecretMessage.css";

const SecretMessage = ({show}) => {
  return (
    <>
      <h2 className="secret">Secret message: {show? "Dev é muito Legal" : "••••••••••••••••"}</h2>
    </>
  )
}
export default SecretMessage;