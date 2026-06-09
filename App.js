import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image
} from 'react-native';

export default function App() {

  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [idade, setIdade] = useState('');
  const [atividade, setAtividade] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularCalorias = () => {
    if (!peso || !altura || !idade || !atividade) {
      setResultado("Preencha todos os campos.");
      return;
    }

    const p = parseFloat(peso);
    const a = parseFloat(altura);
    const i = parseInt(idade);
    const fator = parseFloat(atividade);

    const tmb = (10 * p) + (6.25 * a) - (5 * i) + 5;
    const calorias = tmb * fator;

    setResultado(`Você precisa de aproximadamente ${calorias.toFixed(0)} kcal por dia.`);
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : null}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Image 
         source={require('./assets/logo.png.jpg')} 
        style={styles.logo}
        />

        <Text style={styles.titulo}>Calculadora Nutricional</Text>

        <TextInput
          style={styles.input}
          placeholder="Peso (kg)"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />

        <TextInput
          style={styles.input}
          placeholder="Altura (cm)"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />

        <TextInput
          style={styles.input}
          placeholder="Idade"
          keyboardType="numeric"
          value={idade}
          onChangeText={setIdade}
        />

        <TextInput
          style={styles.input}
          placeholder="Fator atividade (1.2 - 1.9)"
          keyboardType="numeric"
          value={atividade}
          onChangeText={setAtividade}
        />

        {/* Informações sobre fator atividade */}
        <View style={styles.boxInfo}>
          <Text style={styles.tituloInfo}>Fatores de Atividade:</Text>

          <Text style={styles.textoInfo}>1.2 → Sedentário (sem exercícios)</Text>
          <Text style={styles.textoInfo}>1.375 → Leve (1–3 dias/semana)</Text>
          <Text style={styles.textoInfo}>1.55 → Moderado (3–5 dias/semana)</Text>
          <Text style={styles.textoInfo}>1.725 → Intenso (6–7 dias/semana)</Text>
          <Text style={styles.textoInfo}>1.9 → Muito intenso (trabalho físico pesado)</Text>
        </View>

        <TouchableOpacity style={styles.botao} onPress={calcularCalorias}>
          <Text style={styles.textoBotao}>Calcular</Text>
        </TouchableOpacity>

        {resultado && (
          <Text style={styles.resultado}>{resultado}</Text>
        )}

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f7f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#2e7d32',
    textAlign: 'center'
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff'
  },
  boxInfo: {
    width: '100%',
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },
  tituloInfo: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
    color: '#1b5e20'
  },
  textoInfo: {
    fontSize: 14,
    marginBottom: 4,
    color: '#2e7d32'
  },
  botao: {
    backgroundColor: '#2e7d32',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 10
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  resultado: {
    marginTop: 30,
    fontSize: 18,
    textAlign: 'center',
    color: '#333'
  },
  logo: {
  width: 120,
  height: 120,
  resizeMode: 'contain',
  marginBottom: 15
  }

});