import { useState } from "react";
import "./Contador.css"
import Button from "../Button/Button";
const Contador = () => {
    let [count, setCount] = useState(0);
    const incrementar = () => {
        setCount(count+1);
    }
    const decrementar = () => {
        setCount(count-1);
    }
    const limpar = () => {
        setCount(0);
    }
    return(
        <div className="count-div">
            <h2>Contador: <strong>{count}</strong></h2>
            <div className="btn-div">
                <Button title="Incrementar" color="lime" action={incrementar}/>
                <Button title="Decrementar" color="red" action={decrementar}/>
                <Button title="Limpar" color="cyan" action={limpar}/>
            </div>
        </div>
    )
}
export default Contador;