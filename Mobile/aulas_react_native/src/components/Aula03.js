import {View, Text, FlatList} from 'react-native'
import Hr from './Hr'
import Aula03_Exercicio from './Aula03_Exercicio'
import Aula03_Exercicio2 from './Aula03_Exercicio2'


const Aula03 = () => {
    //Definindo um vetor de turmas como fonte de dados  lista
    const turmas = [
        {id:1, turma:'3º A', pg: 10},
        {id:2, turma:'3º B', pg: 0},
        {id:3, turma:'2º A', pg: 7},
        {id:4, turma:'2º B', pg: 5}
    ]

    //function exibirItens lista ( {item} ) {
    const exibirItensLista = ( {item}) => {
      <View style={{flexDirection: 'row', justifyContent:'space-between', padding:10}}>
        <Text>Turma: {item.turma}</Text>
      </View>
    }
    const exibirItensListaInterclasse = ( {item}) => {
        return(

        
      <View style={{flexDirection: 'row', justifyContent:'space-between', padding:10}}>
        <Text>{item.id}º</Text>
        <Text>Turma: {item.turma}</Text>
        <Text>Pontos: {item.pg}</Text>
      </View>
      )
    }

    return (
        <View>
            <Hr/>
            <Text>Aula 03 - Listas com FlatList</Text>
            <Text>Aprendendo a manipular listas em React Native</Text>
            <Hr/>
            <Text>Lista de turmas</Text>
            {
                turmas.map( (linha) => (
                    <Text key={linha.id}>{linha.turma}</Text>
                ))
            }

            <Text>Lista com o FlatList</Text>
            {/* Componente FlatLista para exibir dados. Este componente é mais otimizado e 
            eficiente para exibição de listas */}
            <FlatList
                 data={turmas} //Passando o vetor turmas para o Flat como pros
                 renderItem={exibirItensLista} //Função que "desenha/renderiza" os itens
                 keyExtractor={(item) => item.id} //Função que gerencia as chaves únicas da lista
            />
            <hr/>
            {/* Classificação do Interclasse de SESI utilizando FlatList */}
            <Text style={{textAlign: 'center', fontSize: 20, fontWeight: 'bold'}}>
                Interclasse SESI 2026
            </Text>
            <FlatList
                 data={turmas} 
                 renderItem={exibirItensListaInterclasse} 
                 keyExtractor={(item) => {item.id}} 
            />
            <Aula03_Exercicio/>
            <Aula03_Exercicio2/>
        </View>


    )
}

export default Aula03