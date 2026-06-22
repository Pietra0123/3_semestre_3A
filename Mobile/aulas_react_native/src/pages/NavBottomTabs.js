import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

const Tab = createBottomTabNavigator ();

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

const NavBottomTab = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName='Login' screenOptions={defaultHeader}>

       {/* Login */}
        <Tab.Screen
          name='Login'
          component={Login}
          options={{
            title: 'Login',
            headerStyle: {
              backgroundColor: '#974fef',
            },
          }}
        />
        {/* HOME */}
        <Tab.Screen
          name='Home'
          component={Home}
          options={{
              tabBarIcon: ({size, color}) => <FontAwesome5 name="home" size={24} color="black" /> ,
            title: '🏠 Home',
            headerStyle: {
              backgroundColor: '#4fbaef',
            },
          }}
        />
        {/* NavDrawer */}
        <Tab.Screen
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
        <Tab.Screen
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
        <Tab.Screen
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
        <Tab.Screen
          name='Grafico'
          component={Grafico}
          options={{
            title: '📈 Gráfico',
            headerStyle: {
              backgroundColor: '#E63946',
            },
          }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  )
}

export default NavBottomTab