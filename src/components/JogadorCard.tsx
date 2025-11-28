import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function JogadorCard({ jogador, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={{flex:1}}>
        <Text style={styles.nome}>{jogador.NOME_JG}</Text>
        <Text style={styles.info}>Time: {jogador.TIME_JG}</Text>
        <Text style={styles.info}>Pontos: {jogador.PONTOS_JG} Assistências: {jogador.ASSISTENCIAS_JG} Rebotes: {jogador.REBOTES_JG}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnEdit} onPress={onEdit}>
          <Ionicons name="create-outline" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => {
          Alert.alert('Confirmar', 'Excluir jogador?', [
            {text:'Cancelar', style:'cancel'},
            {text:'Excluir', style:'destructive', onPress:onDelete}
          ]);
        }}>
          <Ionicons name="trash-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection:'row',
    backgroundColor:'#fff',
    padding:16,
    marginVertical:8,
    borderRadius:12,
    elevation:3,
    alignItems:'center'
  },
  nome: { fontSize:18, fontWeight:'700', color:'#222' },
  info: { color:'#666', marginTop:4 },
  actions: { flexDirection:'row', gap:8, marginLeft:12 },
  btnEdit: { backgroundColor:'#4CAF50', padding:8, borderRadius:8 },
  btnDelete: { backgroundColor:'#E53935', padding:8, borderRadius:8 },
});
