const Aula13_Usuario = ({usuario, botaoExcluir}) => {

    if (!usuario) return
   
    return(
        <div style={estilos.cardProduto}>
            <p><strong>nome: </strong>{usuario.nome}</p>
            <p><strong>email: </strong>{usuario.email}</p>
              <a style={estilos.botao} onClick={() => botaoExcluir(usuario.id_usuario)}>Excluir</a>
        </div>
    )
}

const estilos = {
    cardProduto: {
        border: "1px solid #ccc",
        padding: 10,
        width: 250,
        textAlign: 'center'
    },


    imagem: {
        height: 150,
        width: "100%",
        objectFit: "contain"
    },


    titulo: {
        fontSize: 14,
        color: "#333",
        textAlign: "center"
    },


    preco: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#e30613"
    },


    botao: {
        display: "inline-block",
        background: "#e30613",
        color: "white",
        textDecoration: "none",
        padding: "8px 12px",
        borderRadius: 5,
        marginTop: 10,
        fontWeight: "bold"
    },


    freteGratis: {
        fontWeight: "bold"
    }
}

export default Aula13_Usuario