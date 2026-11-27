import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Busca({ termo, onTermoAlterado, onBuscar, onLimpar }) {
  return (
    <View style={styles.linha}>
      <TextInput
        style={styles.campo}
        value={termo}
        onChangeText={onTermoAlterado}
        placeholder="Digite o título de um filme"
        placeholderTextColor="#928E85"
      />

      {termo !== '' && (
        <Pressable
          style={styles.botaoLimpar}
          onPress={onLimpar}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
        >
          <Text style={styles.textoBotao}>✕</Text>
        </Pressable>
      )}

      <Pressable
        style={styles.botao}
        onPress={onBuscar}
        accessibilityRole="button"
      >
        <Text style={styles.textoBotao}>Buscar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 8,
  },
  campo: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#526174',
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#171A4A',
    color: '#F2F5F6',
  },
   botaoLimpar: {
    minHeight: 44,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#FF746C',
  },
  botao: {
    minHeight: 44,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#80EF80',
  },
  textoBotao: {
    color: '#F2F5F6',
    fontWeight: 'bold',
  },
});