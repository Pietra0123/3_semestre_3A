import Aula11_CadastroProduto from "./Aula11_CadastroProdutos"
import { estilos } from "../styles/Estilos"

const Aula11 = () => {
    return(
    <div style={estilos.cardAula}>
    <h2>Aula 11 - Cadastro de produtos</h2>
    <h3>Criando uma lista de produtos e armazenando os dados localmente</h3>
    <Aula11_CadastroProduto/>
  
    </div>
    )
}

export default Aula11