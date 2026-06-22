import { View, Text, TouchableOpacity } from 'react-native'

const Grafico = ({ navigation }) => {
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(233, 68, 68, 0.84)',
            padding: 20
        }}>

            <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: 40
            }}>
                TELA DE GRÁFICO
            </Text>

            <TouchableOpacity
                style={styles.btnGraf}
                onPress={() => navigation.navigate('Relatorio')}
            >
                <Text style={styles.txtBtn}>Relatório</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnGraf, { backgroundColor: '#00A86B' }]}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.txtBtn}>Cadastro</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnGraf, { backgroundColor: '#333' }]}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.txtBtn}>Voltar</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Grafico

const styles = {
    btnGraf: {
        width: '85%',
        padding: 15,
        backgroundColor: '#E63946',
        borderRadius: 15,
        marginTop: 15,
        alignItems: 'center',
        elevation: 6
    },
    txtBtn: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    }
}