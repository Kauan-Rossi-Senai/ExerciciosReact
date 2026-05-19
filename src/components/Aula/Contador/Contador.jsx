import { useState } from "react";
import "./Contador.css";
const Contador = () => {
    let[count, setCount] = useState(0)

    return(
        <div className="container-4">
            <h3>Contador: {count}</h3>
            <div className="btn-container">
                <button
                    onClick={() => {setCount(count+1)}}
                >
                    Incrementar
                </button>
                <button
                    onClick={() => {setCount(0)}}
                >
                    Zerar
                </button>
            </div>
        </div>
    )
}
export default Contador;