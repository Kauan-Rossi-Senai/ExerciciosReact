import { useState } from "react";
import Button from "../Button/Button";
import "./Form.css"
const Form = () => {
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[tel, setTel] = useState("");
    const[nameInput, setNameInput] = useState("");
    const[emailInput, setEmailInput] = useState("");
    const[telInput, setTelInput] = useState("");

    const updateState = () =>{
        setName(nameInput);
        setEmail(emailInput);
        setTel(telInput);
    }
    return(
        <form className="form">
            <div className="input-container">
                <div className="input-div">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                    />
                </div>
                <div className="input-div">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                    />
                </div>
                <div className="input-div">
                    <label htmlFor="tel">Tel</label>
                    <input
                        type="tel"
                        id="tel"
                        value={telInput}
                        onChange={(e) => setTelInput(e.target.value)}
                    />
                </div>
                <Button title="Submit" color="aquamarine" action={updateState}/>
            </div>
            <div className="info">
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Tel:</strong> {tel}</p>
            </div>
        </form>
    )
}
export default Form;