import React, { useState } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';

export default function App() {
  const [texto1, setTexto1] = useState('Oi');
  const [texto2, setTexto2] = useState('Olá');

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>{texto1}</Text>
      <Text style={styles.texto}>{texto2}</Text>
      
      <Button 
        title="Botão 1" 
        onPress={() => setTexto1('Oi! Botão 1 clicado!')} 
      />
      
      <Button 
        title="Botão 2" 
        onPress={() => setTexto2('Olá! Botão 2 clicado!')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  texto: {
    fontSize: 20,
    marginBottom: 10,
  },
});
