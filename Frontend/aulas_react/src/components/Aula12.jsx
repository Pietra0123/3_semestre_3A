import { estilos } from "../styles/Estilos"
import { useState, useEffect } from "react"
import Aula12_CEP from "./Aula12_CEP"

const Aula12 = () => {
    const [dogImagem, setDogImagem]= useState('')

       async function buscarDados(){
        try{
            const resposta = await fetch('https://dog.ceo/api/breeds/image/random')
            const dados = await resposta.json()

                setDogImagem(dados.message);

        } catch(erro){
            console.error('Erro ao buscar dados da API:', erro.message)
        }
    }

   useEffect( () => {
    buscarDados()
   }, []) 


    return (
        <div style={estilos.cardAula}>
            <h2>Aula 12 - Consumo de APIs</h2>
            <h3>Aprendendo a utlizar APIs em React</h3>
            <hr />
            <div>
                <p>Imagem de cachorro da API Dog CEO</p>
                <img src={dogImagem} width={300} />
                <button onClick={buscarDados}>Nova Foto</button>
            </div>
            <Aula12_CEP />
        </div>
    )
}

export default Aula12;
