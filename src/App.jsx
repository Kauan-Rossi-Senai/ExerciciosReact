import "./App.css";
import Contador from "./components/Aula/Contador/Contador.jsx";
import Title from "./components/Aula/Title/Title.jsx"
import TitleProps from "./components/Aula/TitleProps/TitleProps.jsx";
import TitleUseState from "./components/Aula/TitleUseState/TitleUseState.jsx";
const App = () => {
  return (
    <>
      <Title />
      <hr />
      <TitleProps 
        desc="Front-End"
        cor="green"
      />
      <hr />
      <TitleProps 
        cor="red" 
        qtd="20"
        paragrafo={true}
      />
      <hr />
      <TitleUseState
        cor = "orange"
      />
      <hr />
      <Contador />
    </>
  )
}
export default App;