import { StyleSheet, Text, View } from 'react-native';

export default function Creditos() {
  return (
    <View>
      <Text style={estilos.texto}>
        Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  texto: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#526174',
  }
});