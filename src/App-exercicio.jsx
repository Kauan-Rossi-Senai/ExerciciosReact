import "./App.css";
import Contador from "./components/Contador/Contador";
import Form from "./components/Form/Form";
import ProductCard from "./components/ProductCard/ProductCard";
import SecretMessage from "./components/SecretMessage/SecretMessage";
import Welcome from "./components/Welcome/Welcome";

const App = () => {
  return (
    <>
      <Welcome name="Kauan" />
      <SecretMessage />
      <SecretMessage show={true}/>
      <hr />
      {/* <div className="card-div">
        <ProductCard title="JavaScript" desc="R$1,00" img="../../public/js.png" alt="JS Image"/>
        <ProductCard title="React" desc="R$2,00" img="../../public/react.png" alt="React Image"/>
        <ProductCard title="Linux" desc="R$3,00" img="../../public/linux.jpg" alt="Linux Image"/>
      </div> */}
      <hr />
      <Contador />
      <hr />
      <div className="form-div">
        <Form />
      </div>
    </>
  )
}
export default App;