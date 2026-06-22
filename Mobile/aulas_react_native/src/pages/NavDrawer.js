import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';



import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Aula01 from '../components/Aula01'
import Aula02_Flexbox from '../components/Aula02_Flexbox'
import Aula02 from '../components/Aula02'
import Aula03 from '../components/Aula03'
import Aula04 from '../components/Aula04'
import Aula05 from '../components/Aula05'
import Aula06 from '../components/Aula06'
import Aula07 from '../components/Aula07'

const Drawer = createDrawerNavigator();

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

const NavDrawer = () => {
  return (
    // <NavigationContainer>
      <Drawer.Navigator screenOptions={defaultHeader}>

        {/* HOME */}
        <Drawer.Screen
          name='Home'
          component={Home}
          options={{
            drawerIcon: ({size, color}) => <FontAwesome name="home" size={size} color={color} />,
            title: ' Home',
            headerStyle: {
              backgroundColor: '#4fbaef',
            },
            
          }}
        />

        {/* CADASTRO */}
        <Drawer.Screen
          name='Cadastro'
          component={Cadastro}
          options={{
              drawerIcon: ({size, color}) => <Ionicons name="add-circle-outline" size={size} color={color} />,
            title: 'Cadastro',
            headerStyle: {
              backgroundColor: '#00A86B',
            },
          }}
        />

        {/* RELATÓRIO */}
        <Drawer.Screen
          name='Relatorio'
          component={Relatorio}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="report" size={size} color= {color} />,
            title: ' Relatório',
            headerStyle: {
              backgroundColor: '#FF8C00',
            },
          }}
        />

        {/* GRÁFICO */}
        <Drawer.Screen
          name='Grafico'
          component={Grafico}
          options={{
              drawerIcon: ({size, color}) => <Ionicons name="stats-chart" size={size} color={color} /> ,
            title: ' Gráfico',
            headerStyle: {
              backgroundColor: '#E63946',
            },
          }}
        />
        {/* Aula01 */}
        <Drawer.Screen
          name='Aula01'
          component={Aula01}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula01 ',
            headerStyle: {
            backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula02_Flexbox */}
        <Drawer.Screen
          name='Aula02_Flexbox'
          component={Aula02_Flexbox}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula02_Flexbox ',
            headerStyle: {
            backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula02 */}
        <Drawer.Screen
          name='Aula02 '
          component={Aula02}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula02',
            headerStyle: {
             backgroundColor: '#141313',
            },
          }}
        />
  
        {/* Aula03 */}
        <Drawer.Screen
          name='Aula03'
          component={Aula03}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula03',
            headerStyle: {
              backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula04*/}
        <Drawer.Screen
          name='Aula04'
          component={Aula04}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula04',
            headerStyle: {
              backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula05 */}
        <Drawer.Screen
          name='Aula05'
          component={Aula05}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula05',
            headerStyle: {
              backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula06 */}
        <Drawer.Screen
          name='Aula06'
          component={Aula06}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula06',
            headerStyle: {
              backgroundColor: '#141313',
            },
          }}
        />
        {/* Aula07 */}
        <Drawer.Screen
          name='Aula07'
          component={Aula07}
          options={{
              drawerIcon: ({size, color}) => <MaterialIcons name="class" size={size} color={color} /> ,
            title: ' Aula07',
            headerStyle: {
              backgroundColor: '#141313',
            },
          }}
        />
        

      </Drawer.Navigator>
    // {/* </NavigationContainer> */}

  )
}

export default NavDrawer