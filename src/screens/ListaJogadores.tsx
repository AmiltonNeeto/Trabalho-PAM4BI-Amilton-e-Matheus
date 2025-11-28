import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import JogadorCard from '../components/JogadorCard';
import { openDatabase, getJogadores, deleteJogador } from '../../banco/ConfigBanco';

export default function ListaJogadores({ navigation }) {
  const [db, setDb] = useState(null);
  const [lista, setLista] = useState([]);

  async function carregar() {
    const database = await openDatabase();
    setDb(database);
    if (database) {
      const jogadores = await getJogadores(database);
      setLista(jogadores || []);
    }
  }

  useEffect(() => {
    const unsub = navigation.addListener('focus', carregar);
    carregar();
    return unsub;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.ID_JG.toString()}
        renderItem={({ item }) => (
          <JogadorCard
            jogador={item}
            onEdit={() => navigation.navigate('FormJogador', { jogador: item })}
            onDelete={async () => {
              if (db) {
                await deleteJogador(db, item.ID_JG);
                carregar();
              }
            }}
          />
        )}
        ListEmptyComponent={() => <Text style={{textAlign:'center', marginTop:20}}>Nenhum jogador encontrado.</Text>}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('FormJogador')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#1976D2',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});
