import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useEffect,useState } from 'react';

import Cabecalho from './src/components/Cabecalho'
import Creditos from './src/components/Creditos'
import Carregando from './src/components/Carregando'
import ListaFilmes from './src/components/ListaFilmes'

import backendClient from './src/utils/backendClient'

export default function App() {

  const [emAlta, setEmAlta] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    backendClient.get('/em-alta')
      .then((resposta) => {
        setEmAlta(resposta.data);
      })
      .catch((falha) => {
        console.log(falha);
        setErro('Não foi possível carregar os filmes. Verifique se o backend está no ar.');
      })
      .finally(() => {
        setCarregando(false);
      });
  }, []);

  let conteudo;

  if (carregando) {
    conteudo = <Carregando mensagem="Buscando os filmes em alta..." />;
  } else if (erro) {
    conteudo = <Text style={styles.erro}>{erro}</Text>;
  } else {
    conteudo = <ListaFilmes titulo="Em alta nesta semana" filmes={emAlta} />;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <Cabecalho/>
        <View style={styles.areaFilmes}>
          {conteudo}
        </View>
        <Creditos/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#171A4A'
  },
areaFilmes: {
  flex: 1,
  alignSelf: 'stretch',
},
erro: {
  margin: 16,
  color: '#FF2C2C',
  textAlign: 'center',
},
});
