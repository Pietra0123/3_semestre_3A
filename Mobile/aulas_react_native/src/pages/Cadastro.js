import { View, Text, TouchableOpacity } from 'react-native'

const Cadastro = ({ navigation }) => {
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(108, 162, 109, 0.87)',
            padding: 20
        }}>

            <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: 40
            }}>
                TELA DE CADASTRO
            </Text>

            <TouchableOpacity
                style={styles.btnCad}
                onPress={() => navigation.navigate('Relatorio')}
            >
                <Text style={styles.txtBtn}>Relatório</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnCad, { backgroundColor: '#E63946' }]}
                onPress={() => navigation.navigate('Grafico')}
            >
                <Text style={styles.txtBtn}>Gráfico</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnCad, { backgroundColor: '#333' }]}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.txtBtn}>Voltar</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Cadastro

const styles = {
    btnCad: {
        width: '85%',
        padding: 15,
        backgroundColor: '#00A86B',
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