import { StyleSheet, Text, View } from 'react-native';

export default function Cabecalho() {
  return (
    <View>
      <Text style={estilos.titulo}>🍿 OndePassa</Text>
      <Text style={estilos.subtitulo}>
        Descubra onde assistir qualquer filme
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F2F5F6',
  },
  subtitulo: {
    marginTop: 6,
    fontSize: 15,
    color: '#928E85',
  },
});