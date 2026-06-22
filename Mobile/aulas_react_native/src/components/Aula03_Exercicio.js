import { View, Text, FlatList, StyleSheet } from 'react-native'
import Hr from './Hr'

const Aula03_Exercicio = () => {


    const alunos = [
        {id:1, aluno: 'João', materia: 'Matemática', media: 8.0, faltas: 2},
        {id:2, aluno: 'Mateo ', materia: 'Português', media: 7.0, faltas: 5},
        {id:3, aluno: 'Lara', materia: 'História', media: 6.0, faltas: 3},
        {id:4, aluno: 'Pietra', materia: 'Geografia', media: 9.0, faltas: 1},
    ]


    
    const exibirItensLista = ( {item}) => {
        return(
       
      <View style={{flexDirection: 'row', justifyContent:'space-between', padding:10}}>
        <Text style={{flex:1, textAlign: 'left'}}>{item.id}</Text>
        <Text style={{flex:1, textAlign: 'left'}}>Aluno:{item.aluno}</Text>
        <Text style={{flex:1, textAlign: 'left'}}>{item.materia}</Text>
        <Text >Média: {item.media}</Text>
      </View>
      )
    }
      return (
        <View>

            {/* Classificação do Interclasse de SESI utilizando FlatList */}
            <Text style={{textAlign: 'center', fontSize: 20, fontWeight: 'bold'}}>
                Boletim alunos 
            </Text>
            <FlatList
                 data={alunos} 
                 renderItem={exibirItensLista} 
                 keyExtractor={(item) => {item.id}} 
            />

        </View>


    )
}


export default Aula03_Exercicio
