import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

const Login = ({ navigation }) => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>

      <Text style={{ fontSize: 30}}>TELA DE LOGIN</Text>
      {/* nos botões, no onPress dizemos que queremos navegar para outra tela */}

         <Button title='ENTRAR' onPress={() => navigation.navigate('MenuPrincipal')} />

     
    </View>
  );
}



export default Login;


