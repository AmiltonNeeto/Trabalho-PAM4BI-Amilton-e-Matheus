import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { openDatabase, insertJogador, updateJogador } from '../../banco/ConfigBanco';

export default function FormJogador({ route, navigation }) {
  const jogador = route.params?.jogador;

  const [nome, setNome] = useState(jogador?.NOME_JG || '');
  const [time, setTime] = useState(jogador?.TIME_JG || '');
  const [pontos, setPontos] = useState(String(jogador?.PONTOS_JG ?? ''));
  const [assistencias, setAssistencias] = useState(String(jogador?.ASSISTENCIAS_JG ?? ''));
  const [rebotes, setRebotes] = useState(String(jogador?.REBOTES_JG ?? ''));

  async function salvar() {
    if (!nome.trim()) return Alert.alert("Erro", "Informe o nome!");
    if (!time.trim()) return Alert.alert("Erro", "Informe o time!");
    if (isNaN(parseInt(pontos))) return Alert.alert("Erro", "Pontos deve ser número!");
    if (isNaN(parseInt(assistencias))) return Alert.alert("Erro", "Assistências deve ser número!");
    if (isNaN(parseInt(rebotes))) return Alert.alert("Erro", "Rebotes deve ser número!");

    const db = await openDatabase();
    if (!db) return;

    if (jogador) {
      await updateJogador(db, jogador.ID_JG, nome, time, parseInt(pontos), parseInt(assistencias), parseInt(rebotes));
    } else {
      await insertJogador(db, nome, time, parseInt(pontos), parseInt(assistencias), parseInt(rebotes));
    }

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text style={styles.label}>Time</Text>
      <TextInput style={styles.input} value={time} onChangeText={setTime} />

      <Text style={styles.label}>Pontos por Jogo</Text>
      <TextInput style={styles.input} value={pontos} onChangeText={setPontos} keyboardType="numeric" />

      <Text style={styles.label}>Assistências por Jogo</Text>
      <TextInput style={styles.input} value={assistencias} onChangeText={setAssistencias} keyboardType="numeric" />

      <Text style={styles.label}>Rebotes por Jogo</Text>
      <TextInput style={styles.input} value={rebotes} onChangeText={setRebotes} keyboardType="numeric" />

      <TouchableOpacity style={styles.btn} onPress={salvar}>
        <Text style={styles.btnText}>Salvar</Text>
      </TouchableOpacity>
    </View>   
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  btn: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

