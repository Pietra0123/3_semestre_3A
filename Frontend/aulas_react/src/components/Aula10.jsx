import { estilos } from "../styles/Estilos"
import { useState, useEffect } from "react"

const Aula10 = () => {
   const [contador, setContador] = useState(0)

   function botaoContador(){
    const novoContador = contador + 1;
    setContador(novoContador);
    //Armazenando o valor atualdo contador no localStorage
    localStorage.setItem('valor_contador', JSON.stringify(novoContador))
   }

   //
   useEffect(() => {
    console.log(contador);
    document.title = `Contagem ${contador}`
    
   }, [contador])

   //[] significa que o efeito deve ser execultado apenas ao carregar a página
   useEffect (() => {
    //Recuperando os dadosdop localStorage pelo nome da chave
    const contadorSalvo = localStorage.getItem('valor_contador')
    setContador(JSON.parse(contadorSalvo))
   }, [])
   

    return (
        <div style={estilos.cardAula}>
            <h2>Aula 10 - useEffect e localStorage</h2>
            <h3>Conhecendo a Hook useEffect e aprendendo a armazenar dados localmente</h3>
            <hr />
            <h2>Você clicou {contador}</h2>
            <button onClick={botaoContador}>Clique Aqui</button>
        </div>
    )
}

export default Aula10