import { useEffect, useState } from "react"
import Aula13_Usuario from "./Aula13_Usuario"

const Aula13_CRUD_Usuario = () => {
    const [listaUsuarios, setListaUsuarios] = useState([])
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
   
    async function botaoExcluir(id_usuario) {
        if (!window.confirm('Você tem certeza que deseja excluir?')) {
            return
        }
        try {
            //Método DELETE para excluir um produto
            const resposta = await fetch(`http://10.130.42.68:3001/usuarios/${id_usuario}`, {
                method: 'DELETE',
            })

            if (!resposta.ok) {
                throw new Error("Erro ao excluir" + resposta.statusText);
            }

            buscarDados()

        } catch (erro) {
            console.log('erro ao excluir usuario', erro)
        }
    }
   async function botaoAdicionar() {
        const novoUsuario = {
            "nome": nome,
            "email": email,
            "senha": senha
        }

      try{
            //Método POST para criar um novo usuario
            const resposta = await fetch ('http://10.130.42.68:3001/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type' : "application/json"
                },
                body: JSON.stringify(novoUsuario)
               })

               if(!resposta.ok) {
                 throw new Error("Erro ao adicionar" + resposta.statusText);
               }

               buscarDados()
               limparCampos()

        }catch (erro){
            console.log ('erro ao adicionar usuario', erro)
        }

    }
     
    function limparCampos() {
        setNome('')
        setEmail('')
        setSenha('')
    }

    //const buscarDados = async () {
    async function buscarDados () {
        //Método GET para buscas os dados, não preciso informar o método
        const resposta = await fetch ('http://10.130.42.68:3001/usuarios')
        const dados = await resposta.json()
        setListaUsuarios(dados)
    }

    useEffect(() => {
        buscarDados()
    }, [])

    return (
        <div>
            <h1>Cadastro de Usuários</h1>
            <div style={{ display: "flex", flexDirection: 'column', gap: 10 }}>
                <input type="text" placeholder="Nome" value={nome}
                    onChange={(event) => setNome(event.target.value)} style={estilos.input} />
                <input type="email" placeholder="Email" value={email}
                    onChange={(event) => setEmail(event.target.value)}  style={estilos.input} />
                <input type="password" placeholder="Senha" value={senha}
                    onChange={(event) => setSenha(event.target.value)}  style={estilos.input} />
               
                <button onClick={botaoAdicionar} style={estilos.botao}>Adicionar Usuário</button>

                <hr />
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }} >
                    {
                        listaUsuarios.map((usuario, pos) => (
                            <Aula13_Usuario key={pos} usuario={usuario} botaoExcluir={botaoExcluir} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

const estilos = {
    cadastro: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    input: {
        padding: "10px",
        fontSize: "16px",
    },
    botao: {
        backgroundColor: "#e30613",
        color: "#fff",
        borderRadius: "5px",
        fontWeight: "bold",
        border: "none",
        padding: "10px",
        fontSize: "16px",
    }
}

export default Aula13_CRUD_Usuario