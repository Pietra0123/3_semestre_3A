import { estilos } from "../styles/Estilos"
import { useState } from 'react'
import Aula06_Contador from "./Aula06_contador";
import Aula06_Placar from "./Aula06_Placar";
import Aula06_Login from "./Aula06_Login";



const Aula06 = () => {
    //Variavel de estado
    //variavel, função atualização = inicialização da variável
    const [nome, setNome] = useState("Pietra") //Inicializando o estado com uma string vazia
    const [endereco, setEndereco] = useState("")
    const [telefone, setTelefone] = useState("")
    const [visivel, setVisivel] = useState(false)

    function botaoLimpar() {
        setNome('');
        setEndereco('');
        setTelefone('');
    }

    return (
        <div style={estilos.cardAula}>
            <h2>Aula 06 - UseState - Estade de um componente</h2>
            <h3>O Hook useState adiciona estado a componentes funcionais
                permitindo atualizar valores dinamicamente</h3>
            <hr />

            <input type="text" onChange={() => setNome(event.target.value)} value={nome} />
            <input type="text" onChange={() => setEndereco(event.target.value)} value={endereco} />
            <input type="text" onChange={() => setTelefone(event.target.value)} value={telefone} />
            <p>Olá, {nome}, você mora em {endereco}, e seu telefone é {telefone}</p>
            <button onClick={botaoLimpar}>Limpar</button>

            <hr />

            <button onClick={() => setVisivel(!visivel)}>
                {!visivel ? "Mostrar saldo" : "Ocultar Saldo"}
            </button>

            {visivel == true ? <p>Este é um texto secreto 🔒</p> : null}

            <hr />
            <Aula06_Contador />
            <Aula06_Placar />
            <Aula06_Login />
        </div>
    );
};

export default Aula06
