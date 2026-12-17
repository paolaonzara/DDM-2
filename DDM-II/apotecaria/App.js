import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './screens/Acesso/Login';
import Inicio from './screens/Inicio/Home';
import Ingredientes from './screens/CompendioDeErvas/Ingredientes';
import Herbario from './screens/JardimImperial/Herbario';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#F2E9D8'
          }
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="Ingredientes" component={Ingredientes} />
        <Stack.Screen name="Herbario" component={Herbario} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
