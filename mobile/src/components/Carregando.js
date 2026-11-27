import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Carregando({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#FFEE8C" />
      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mensagem: {
    marginTop: 8,
    color: '#928E85',
    textAlign: 'center',
  },
});