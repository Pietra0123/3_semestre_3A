import { View, Text, FlatList, Image, StyleSheet } from 'react-native'
import Hr from './Hr'

const Aula03_Exercicio2 = () => {

    //vetor de produtos
    const produtos = [
        {
            id: 1,
            foto: 'https://dleyjack4mlu0.cloudfront.net/Custom/Content/Products/59/10/5910_notebook-positivo-celeron-4gb-128gb-w11-c4128a-15_m1_638636529764286920.webp',
            nome: 'Notebook',
            categoria: 'Eletrônicos',
            preco: 3500,
            estoque: 77
        },
        {
            id: 2,
            foto: 'https://m.media-amazon.com/images/I/51nj2ICJyeL._AC_UF1000,1000_QL80_.jpg',
            nome: 'Celular',
            categoria: 'Eletrônicos',
            preco: 5000,
            estoque: 11
        },
        {
            id: 3,
            foto: 'https://d87n9o45kphpy.cloudfront.net/Custom/Content/Products/28/00/2800271_tenis-ollie-originals-rocky-street-masculino-nobuck-preto-5195280_l1_638475586200671648.webp',
            nome: 'Tênis',
            categoria: 'Vestuário',
            preco: 300,
            estoque: 33
        }
    ]

    const exibirProduto = ({item}) => {
        return (
            <View style={styles.card}>
                <Image source={{uri: item.foto}} style={styles.imagem} />

                <View style={styles.info}>
                    <Text>ID: {item.id}</Text>
                    <Text>Nome: {item.nome}</Text>
                    <Text>Categoria: {item.categoria}</Text>
                    <Text>Preço: R$ {item.preco}</Text>
                    <Text>Estoque: {item.estoque}</Text>
                </View>
            </View>
        )
    }

    return (
        <View>
            <Hr />
            <Text style={styles.titulo}>
                Lista de Produtos
            </Text>
            <Hr />

            <FlatList
                data={produtos}
                renderItem={exibirProduto}
                keyExtractor={(item) => item.id}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold'
    },
    subtitulo: {
        textAlign: 'center',
        marginBottom: 10
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#f0f0f0',
        margin: 10,
        padding: 10,
        borderRadius: 10,
        alignItems: 'center'
    },
    imagem: {
        width: 80,
        height: 80,
        marginRight: 10,
        borderRadius: 10
    },
    info: {
        flex: 1
    }
})

export default Aula03_Exercicio2
