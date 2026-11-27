import { Image, StyleSheet, Text, View, Pressable } from 'react-native';
import { formatarNota } from '../utils/formatacao';

export default function CartaoFilme({ titulo, ano, nota, poster, onSelecionar }) {
  return (
    <Pressable 
      style={styles.cartao}
      onPress={onSelecionar}
      >
      {poster === null ? (
        <View style={[styles.poster, styles.semPoster]}>
          <Text style={styles.textoSemPoster}>Sem pôster</Text>
        </View>
      ) : (
        <Image source={{ uri: poster }} style={styles.poster} />
      )}

      <View style={styles.informacoes}>
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>
        {ano != null && <Text style={styles.detalhe}>{ano}</Text>}
        <Text style={styles.detalhe}>{formatarNota(nota)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#526174',
    borderRadius: 6,
    marginBottom: 8,
    padding: 8
  },
  poster: {
    width: 70,
    height: 105,
    borderRadius: 6,
  },
  semPoster: {
    backgroundColor: '#526174',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSemPoster: {
    color: '#171A4A',
    textAlign: 'center',
  },
  informacoes: {
    flex: 1,
    marginLeft: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F2F5F6',
  },
  detalhe: {
    marginTop: 4,
    color: '#928E85',
  },
});