import { View, Text, TouchableOpacity } from 'react-native'

const Home = ({ navigation }) => {
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#4fbaef',
            padding: 20
        }}>

            <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: 40
            }}>
                TELA PRINCIPAL
            </Text>

            <TouchableOpacity
                style={styles.btnHome}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.txtBtn}>Cadastro</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnHome, { backgroundColor: '#FF8C00' }]}
                onPress={() => navigation.navigate('Relatorio')}
            >
                <Text style={styles.txtBtn}>Relatório</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btnHome, { backgroundColor: '#E63946' }]}
                onPress={() => navigation.navigate('Grafico')}
            >
                <Text style={styles.txtBtn}>Gráfico</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Home

const styles = {
    btnHome: {
        width: '85%',
        padding: 15,
        backgroundColor: '#5E17EB',
        borderRadius: 15,
        marginTop: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6
    },
    txtBtn: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    }
}