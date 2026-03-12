import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZovO2-AdMaJk4NagBJ6nmEdiTL_7zNcP4GQ&s' }}
        style={styles.logo}
      />

      <Text style={styles.nome}>
        Bem-vindo à Brasil Cacau!
      </Text>

      <Text style={styles.text}>
       Chocolate é abraço em forma de sabor
      </Text>
      <TouchableOpacity style={styles.primaryButton} onPress={() => console.log('Conhecer Projetos pressionado')} > 
        <Text style={styles.primaryButtonText}>Veja o catálogo completo</Text> 
        </TouchableOpacity> <TouchableOpacity onPress={() => console.log('Login pressionado')} > 
        <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e49b5b', 
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
  },
  
  nome:{
    fontSize: 24,
    color: '#6c3300',
    fontWeight: 'bold',
    marginBottom: 10,
  },

  primaryButton: { 
    backgroundColor: '#f4c085',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8, 
    marginBottom: 15, }, 

  primaryButtonText: { 
    color: '#ff4800',
    fontSize: 16, 
    fontWeight: 'bold', }, 

  loginText: { 
    color: '#ff4800', 
    textDecorationLine: 'underline', 
    fontSize: 16, },
 });
