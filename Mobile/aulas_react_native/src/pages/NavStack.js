import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

const Stack = createNativeStackNavigator();

const defaultHeader = {
  headerStyle: {
    backgroundColor: '#5E17EB',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitleAlign: 'center',
  headerShadowVisible: false,
  animation: 'slide_from_right',
  contentStyle: {
    backgroundColor: '#F4F6FC',
  },
};

const NavStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Login' screenOptions={defaultHeader}>

        {/* HOME */}
        <Stack.Screen
          name='Home'
          component={Home}
          options={{
            title: '🏠 Home',
            headerStyle: {
              backgroundColor: '#4fbaef',
            },
          }}
        />
        {/* Login */}
        <Stack.Screen
          name='Login'
          component={Login}
          options={{
            title: 'Login',
            headerStyle: {
              backgroundColor: '#974fef',
            },
          }}
        />
        {/* NavDrawer */}
        <Stack.Screen
          name='MenuPrincipal'
          component={NavDrawer}
          options={{
            headerShown: false,
            title: 'NavDrawer',
            headerStyle: {
              backgroundColor: '',
            },
          }}
        />

        {/* CADASTRO */}
        <Stack.Screen
          name='Cadastro'
          component={Cadastro}
          options={{
            title: '📝 Cadastro',
            headerStyle: {
              backgroundColor: '#00A86B',
            },
          }}
        />

        {/* RELATÓRIO */}
        <Stack.Screen
          name='Relatorio'
          component={Relatorio}
          options={{
            title: '📊 Relatório',
            headerStyle: {
              backgroundColor: '#FF8C00',
            },
          }}
        />

        {/* GRÁFICO */}
        <Stack.Screen
          name='Grafico'
          component={Grafico}
          options={{
            title: '📈 Gráfico',
            headerStyle: {
              backgroundColor: '#E63946',
            },
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default NavStack