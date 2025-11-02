import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function App() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState(null);

  function verificar() {
    if (numero1.trim() === "" || numero2.trim() === "") {
      Alert.alert("Insira os dois números!");
      return false;
    }
    return true;
  }

  function somar() {
    if (!verificar()) return;
    setResultado(parseFloat(numero1) + parseFloat(numero2));
  }

  function subtrair() {
    if (!verificar()) return;
    setResultado(parseFloat(numero1) - parseFloat(numero2));
  }

  function multiplicar() {
    if (!verificar()) return;
    setResultado(parseFloat(numero1) * parseFloat(numero2));
  }

  function dividir() {
    if (!verificar()) return;
    const n2 = parseFloat(numero2);
    if (n2 === 0) {
      Alert.alert("Não é possível dividir por zero.");
      return;
    }
    setResultado(parseFloat(numero1) / n2);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora</Text>

      <TextInput
        style={styles.input}
        value={numero1}
        onChangeText={setNumero1}
        placeholder="Número 1"
      />

      <TextInput
        style={styles.input}
        value={numero2}
        onChangeText={setNumero2}
        placeholder="Número 2"
      />

      <View style={styles.botoes}>
        <Button title="+ Somar" onPress={somar} />
        <Button title="- Subtrair" onPress={subtrair} />
        <Button title="× Multiplicar" onPress={multiplicar} />
        <Button title="÷ Dividir" onPress={dividir} />
      </View>

      {resultado !== null && (
        <Text style={styles.resultado}>Resultado: {resultado}</Text>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 8,
    paddingHorizontal: 10,
  },
  botoes: {
    width: '80%',
    marginTop: 10,
    gap: 5,
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
