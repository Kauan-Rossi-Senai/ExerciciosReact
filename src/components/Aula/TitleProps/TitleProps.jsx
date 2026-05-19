import "./TitleProps.css";
const TitleProps = ({desc, cor, qtd, paragrafo}) => {
    return(
        <div className="container-2">
            <h2 style={{color: cor}}>Na Disciplina de {desc? desc : "Dev"} você vai aprender o framework react</h2>
            {
                paragrafo? 
                <p>Hoje a aula de {desc? desc : "Dev"} tem {qtd} alunos</p> :
                ""
            }
        </div>
    );
}
export default TitleProps;