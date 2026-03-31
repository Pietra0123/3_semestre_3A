import { useState } from "react"
import { estilos } from "../styles/Estilos"
import Aula07_Perfil from "./Aula07_Perfil"
import Aula09_Numero from "./Aula09_Numero"
import Aula09_ListaNomes from "./Aula09_ListaNomes"

const Aula09 = () => {
    //const numerosSorteados = [ 10, 43, 28, 2 ]
    const [numerosSorteados, setNumerosSorteados] = useState([10, 43, 28,2])

    const [listaPerfis, setListaPerfis] = useState([
        { "nome": "Diogo", "foto": "https://www.ardoce.org.br/img/presidentes/27-diogo.jpeg" },
        { "nome": "Pablo", "foto": "https://i.scdn.co/image/ab67616100005174d6c19a3df291f9d0f3d7248c" },
      ])

    function botaoSortear(){
        const novoNumero = Math.floor(Math.random() * 60) + 1
        setNumerosSorteados( [ ...numerosSorteados, novoNumero] );
        console.log(numerosSorteados);
    }

    function botaoExcluir(nr){
        const listaAtualizada = numerosSorteados.filter((numero) => numero != nr)
        setNumerosSorteados( listaAtualizada )
    }

    return (
        <div style={estilos.cardAula}>
            <h2>Aula 09 - Listas em React</h2>
            <h3>Exibindo conteúdos dinamicamente com listas</h3>
            <hr />

            <button onClick={botaoSortear}>Sortear</button>
            <p>Lista de números sorteados</p>
            {
            //o map é como um for para vetores
              numerosSorteados.map( (numero, index) => (
                //o index serve para identificar cada item
                //a prop key é obrigatório e deve ser única para cada item da lista

                <Aula09_Numero key={index} numero={numero} index={index+1}
                excluir={() => botaoExcluir(numero)}></Aula09_Numero>
              ) )
            }

             <div style={{ display: "flex" }}>
                    {
                      listaPerfis.map((perfil, index) => (
                        <Aula07_Perfil key={index} nome={perfil.nome} foto={perfil.foto} />
                      ))
                    }
                  </div>

            <hr />
            <Aula09_ListaNomes/>
        </div>
    )
}

export default Aula09