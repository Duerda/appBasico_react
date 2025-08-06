import React, { useState } from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  // Variáveis de estado organizadas
  const [mensagemTopo, setMensagemTopo] = useState('Oi');
  const [mensagemBaixo, setMensagemBaixo] = useState('Olá');

  // Funções de callback organizadas
  const handleBotao1Press = () => {
    setMensagemTopo('Oi! Botão 1 clicado!');
  };

  const handleBotao2Press = () => {
    setMensagemBaixo('Olá! Botão 2 clicado!');
  };

  const handleResetPress = () => {
    setMensagemTopo('Oi');
    setMensagemBaixo('Olá');
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.mensagem}>{mensagemTopo}</Text>
        <Text style={styles.mensagem}>{mensagemBaixo}</Text>
      </View>
      
      <View style={styles.botoesContainer}>
        <TouchableOpacity 
          style={[styles.botao, styles.botaoPrimario]} 
          onPress={handleBotao1Press}
        >
          <Text style={styles.botaoTexto}>Botão 1</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.botao, styles.botaoSecundario]} 
          onPress={handleBotao2Press}
        >
          <Text style={styles.botaoTexto}>Botão 2</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoReset]} 
          onPress={handleResetPress}
        >
          <Text style={styles.botaoTexto}>Resetar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mensagem: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginVertical: 8,
    textAlign: 'center',
  },
  botoesContainer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    gap: 15,
  },
  botao: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  botaoPrimario: {
    backgroundColor: '#007AFF',
  },
  botaoSecundario: {
    backgroundColor: '#34C759',
  },
  botaoReset: {
    backgroundColor: '#FF3B30',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
