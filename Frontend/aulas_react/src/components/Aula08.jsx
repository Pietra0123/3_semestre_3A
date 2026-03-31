import {estilos} from "../styles/Estilos"
import jogo from '../assets/jogo.png'

const Aula08 = () => {
    return (
    <div style={estilos.cardAula}>
        <h2>Aula 08 - Revisão </h2>
        <h3>Revisão de conteúdo com o Jogo Número Secreto</h3>
        <hr />
       <a href="https://vercel.com" target="_blank">
       <img src= {jogo} alt="" style={{ width: '100%' }}/>
       Link do Jogo
       </a>     
    </div>
    )
}

export default Aula08 