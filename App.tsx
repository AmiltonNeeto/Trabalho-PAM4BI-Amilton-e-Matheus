import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { openDatabase, createTableJogador } from './banco/ConfigBanco';
import ListaJogadores from './src/screens/ListaJogadores';
import FormJogador from './src/screens/FormJogador';

const Stack = createNativeStackNavigator();

export default function App() {

  useEffect(() => {
    async function init() {
      try {
        const db = await openDatabase();
        await createTableJogador(db);
      } catch (e) {
        console.error("ERRO AO INICIAR BANCO:", e);
      }
    }
    init();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="ListaJogadores"
          component={ListaJogadores}
          options={{ title: 'Jogadores' }}
        />
        <Stack.Screen 
          name="FormJogador"
          component={FormJogador}
          options={{ title: 'Cadastro' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
