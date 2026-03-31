import { use, useEffect, useState } from "react";
import Aula13_Produto from "./Aula13_Produto";

const Aula13_CRUD_Produtos = () => {
    const [listaProdutos, setListaProdutos] = useState([
    ]);
    const [nomeProduto, setNomeProduto] = useState('');
    const [precoProduto, setPreco] = useState('');
    const [linkImagem, setLinkImagem] = useState('');
    const [linkProduto, setLinkProduto] = useState('');
    const [categoriaProduto, setCategoria] = useState('');
    const [freteGratis, setFreteGratis] = useState(false);
    //Variaveis de estado para editar um item 
    const [editando, setEditando] = useState(false);
    const [id, setId] = useState('');

    async function botaoAlterar(produto){
    console.log(produto);

        setNomeProduto(produto.nome)
        setPreco(produto.preco)
        setLinkProduto(produto.link_produto)
        setCategoria(produto.categoria)
        setFreteGratis(produto.frete)
        setId(produto.id_produto)
        setEditando(true)
    }

    async function botaoExcluir(id_produto) {
        if (!window.confirm('Você tem certeza que deseja excluir?')) {
            return
        }
        try {
            //Método DELETE para excluir um produto
            const resposta = await fetch(`http://10.130.42.68:3001/produtos/${id_produto}`, {
                method: 'DELETE',
            })

            if (!resposta.ok) {
                throw new Error("Erro ao excluir" + resposta.statusText);
            }

            buscarDados()

        } catch (erro) {
            console.log('erro ao excluir produto', erro)
        }
    }

    async function botaoAdicionar() {
        const novoProduto = {
            nome: nomeProduto,
            preco: precoProduto,
            link_imagem: linkImagem,
            link_produto: linkProduto,
            categoria: categoriaProduto,
            frete: freteGratis
        }

        try {
            let endpoint = 'http://10.130.42.68:3001/produtos'
            let metodo = 'POST'

            if(editando == true){
                endpoint = `http://10.130.42.68:3001/produtos/${id} `
                metodo = 'PUT'
            }
            //Método POST para criar um novo produto
            const resposta = await fetch(endpoint, {
                method: metodo,
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify(novoProduto)
            })

            if (!resposta.ok) {
                throw new Error("Erro ao adicionar" + resposta.statusText);
            }

            buscarDados()
            limparCampos()

        } catch (erro) {
            console.log('erro ao adicionar produto', erro)
        }

        setNome('')
        setPreco('')
        setLinkProduto('')
        setLinkImagem('')
        setCategoria('')
        setFreteGratis(false)
        setEditando(false)
    }

    async function buscarDados() {
        //método GET para buscas os dados
        const resposta = await fetch('http://10.130.42.68:3001/produtos')
        const dados = await resposta.json()
        setListaProdutos(dados)
    }

    useEffect(() => {
        buscarDados()
    }, [])

    return (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <h1>Cadastro de produtos</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
                <input type="text" placeholder="Nome do produto" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={nomeProduto} onChange={(event) => setNomeProduto(event.target.value)} />
                <input type="number" placeholder="Preço" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={precoProduto} onChange={(event) => setPrecoProduto(event.target.value)} />
                <input type="link" placeholder="Link da imagem" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={linkImagem} onChange={(event) => setLinkImagem(event.target.value)} />
                <input type="link" placeholder="Link do produto" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={linkProduto} onChange={(event) => setLinkProduto(event.target.value)} />
                <select placeholder="Categoria" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={categoriaProduto} onChange={(event) => setCategoriaProduto(event.target.value)}>
                    <option value="">Selecione uma categoria</option>
                    <option value="eletronicos">Eletrônicos</option>
                    <option value="vestuario">Vestuário</option>
                    <option value="livros">Livros</option>
                </select>
                <span>
                    <input type="checkbox" checked={freteGratis} onChange={(event) => setFreteGratis(event.target.checked)} />
                    Frete Grátis
                </span>
                <button style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '10px', borderRadius: '5px' }} onClick={botaoAdicionar}>
                    {editando == false ? 'Adicionar Produto': 'Atualizar Produto'}
                </button>
            </div>

            <hr />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {/* exibindo a lista dos produtos */}
                {
                    listaProdutos.map((produto, pos) => (
                        <Aula13_Produto key={pos} produtoAtual={produto} botaoExcluir={botaoExcluir} botaoAlterar= {botaoAlterar}/>
                    ))
                }
            </div>

        </div>
    )

}
export default Aula13_CRUD_Produtos
