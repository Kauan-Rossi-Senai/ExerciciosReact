import "./Title.css";
const Title = () => {
    let nome = "Kauan";
  return (
    <div className="container">
        <h1 className="titulo">Aula 2 - Trabalhando com useState</h1>
        <h2 className="subtitulo">Meu nome é {nome} e hoje vamos aprender hook useState</h2>
        <p className="paragrafo">O useState é um Hook fundamental do React que permite criar variáveis de estado em componentes funcionais.</p>
        <p className="paragrafo">Ele retorna um array com a váriavel de estado (valor atual) e uma nova função para atualizá-la, forçandoo componente a renderizar novamente quando o valor muda.</p>
        <img 
            src="reactHook.png" 
            alt="Img reachHook" 
            className="imagem"
        />
    </div>
  )
}
export default Title;