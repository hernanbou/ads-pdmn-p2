import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function Provedores({ titulo, provedores }) {
  if (provedores.length === 0) {
    return null
  }

  return (
    <View style={styles.categoria}>
      <Text style={styles.titulo}>{titulo}</Text>

      <ScrollView horizontal>
        {provedores.map((servico) => (
          <View key={servico.nome} style={styles.servico}>
            <Image
              source={{ uri: servico.logo }}
              style={styles.logo}
            />
            <Text style={styles.nome} numberOfLines={2}>
              {servico.nome}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  categoria: {
    marginTop: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#F2F5F6',
  },
  servico: {
    width: 80,
    marginRight: 8,
    alignItems: 'center',
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 10,
  },
  nome: {
    marginTop: 4,
    fontSize: 11,
    textAlign: 'center',
    color: '#928E85',
  },
})