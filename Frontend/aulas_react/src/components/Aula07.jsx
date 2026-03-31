import {estilos} from "../styles/Estilos"
import Aula07_Multicomponente, { enderecoServidor, MeuComponenteNomeado1 } from "./Aula07_Multicomponente"
import Aula07_Perfil from "./Aula07_Perfil";

const Aula07 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 07 - Importação e exportação de Módulos</h2>
            <h3>Compreendendo Importação e exportação padrão ou nomeada</h3>
            <hr />

            <Aula07_Multicomponente/>
            <MeuComponenteNomeado1/>
            <hr />
            <Aula07_Perfil 
            foto="https://180graus.com/180graus/media/image_bank/2023/7/video-surubex-diz-jojo-ao-invadir-quarto-e-flagrar-intim_1872412945068863793.jpeg.800x0_q85_crop.jpg"
            nome ="Jojo Todynho"
            />
            <Aula07_Perfil 
            foto="https://static.vecteezy.com/ti/vetor-gratis/p1/2275847-avatar-masculino-perfil-icone-de-homem-caucasiano-sorridente-vetor.jpg" 
            nome="Ricardo"
                        />
            <hr />

        </div>
        
    )
    
}

export default Aula07