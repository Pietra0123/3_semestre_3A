import { View, Text, TouchableOpacity } from 'react-native'

const Relatorio = ({ navigation }) => {
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(224, 139, 65, 0.87)',
            padding: 20
        }}>

            <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: 40
            }}>
                TELA DE RELATÓRIO
            </Text>

            <TouchableOpacity
                style={styles.btnRel}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.txtBtn}>Cadastro</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnRel, { backgroundColor: '#E63946' }]}
                onPress={() => navigation.navigate('Grafico')}
            >
                <Text style={styles.txtBtn}>Gráfico</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnRel, { backgroundColor: '#333' }]}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.txtBtn}>Voltar</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Relatorio

const styles = {
    btnRel: {
        width: '85%',
        padding: 15,
        backgroundColor: '#FF8C00',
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