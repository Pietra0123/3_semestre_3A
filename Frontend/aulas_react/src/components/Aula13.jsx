import {estilos} from "../styles/Estilos"
import Aula13_CRUD_Produtos from "./Aula13_CRUD_produtos"
import Aula13_CRUD_Usuario from "./Aula13_CRUD_Usuario"

const Aula13 = () => {
     return (
    <div style={estilos.cardAula}>
        <h2>Aula 13 - CRUD com API</h2>
        <h3>Criando um CRUD utilizando API desenvolvido em Backend</h3>
        <hr />
        <Aula13_CRUD_Produtos/>
        <Aula13_CRUD_Usuario/>
    </div>
    )
}

export default Aula13
