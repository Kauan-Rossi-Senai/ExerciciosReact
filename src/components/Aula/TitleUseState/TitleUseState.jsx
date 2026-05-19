import { useState } from "react";
import "./TitleUseState.css";
const TitleUseState = ({cor}) => {

    const [texto, setTexto] = useState("Título inicial");
    const [inputTexto, setInputTexto] = useState("");

    const mudarTexto = () => {
        setTexto(inputTexto);
    }
    return(
        <div className="container-3">
            <h2 style={{color: cor}}>
                {texto}
            </h2>
            <input
                type="text"
                className="input-texto"
                value={inputTexto}
                onChange={(e) => {setInputTexto(e.target.value)}}
            />
            <button
                className="btn-mudar"
                onClick={() => mudarTexto()}
            >
                Mudar
            </button>
            {/* <button 
                className="btn-mudar"
                onClick={() => mudarTexto()}
            >
                Mudar
            </button> */}
        </div>
    );
}
export default TitleUseState;