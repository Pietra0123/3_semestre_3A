
const Aula11_Produto = ({produtoAtual}) => {
    return(
        <div style={estilos.cardProduto}>
        <img src={produtoAtual.linkImagem} style={estilos.imagem} />
        <h2 style={estilos.titulo}>{estilos.nomeProduto}</h2>
        <p style={estilos.preco}>R$ {produtoAtual.preco}</p>
        {/* Frete Gratis */}
        <a href={produtoAtual.linkProduto} style={estilos.botao}>Ver produto</a>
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
};

export default Aula11_Produto