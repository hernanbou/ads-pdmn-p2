import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useEffect,useState } from 'react';

import Cabecalho from './src/components/Cabecalho'
import Creditos from './src/components/Creditos'
import Carregando from './src/components/Carregando'
import ListaFilmes from './src/components/ListaFilmes'
import Busca from './src/components/Busca'
import DetalhesFilme from './src/components/DetalhesFilme'

import backendClient from './src/utils/backendClient'

export default function App() {

  const [emAlta, setEmAlta] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [termo, setTermo] = useState('');
  const [termoBuscado, setTermoBuscado] = useState('');
  const [resultados, setResultados] = useState(null);
  const [pedidoDeBusca, setPedidoDeBusca] = useState(null);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

  function buscarFilmes() {
    setPedidoDeBusca({ texto: termo });
  }

  function limparBusca() {
    setPedidoDeBusca(null);
    setTermo('');
    setResultados(null);
    setErro(null);
  }

  function exibirFilmes() {
    if (resultados === null) {
      return <ListaFilmes 
        titulo="Em alta nesta semana"
        filmes={emAlta}
        onSelecionar={setFilmeSelecionado} 
      />;
    }

    if (resultados.length === 0) {
      return <Text style={styles.textoNotFound}>{`Nenhum filme encontrado para “${termoBuscado}”.`}</Text>;
    }

    return (
      <ListaFilmes
        titulo={`Resultados para “${termoBuscado}”`}
        filmes={resultados}
        onSelecionar={setFilmeSelecionado}
      />
    );
  }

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

  useEffect(() => {
    if (pedidoDeBusca === null || carregando) {
      return;
    }

    let pedidoAtivo = true;

    async function consultarFilmes() {
      try {
        const resposta = await backendClient.get('/filmes', {
          params: { busca: pedidoDeBusca.texto },
        });

        if (pedidoAtivo) {
          setResultados(resposta.data);
          setTermoBuscado(pedidoDeBusca.texto);
          setErro(null);
        }
      } catch (erroDaRequisicao) {
        if (pedidoAtivo) {
          setErro(
            erroDaRequisicao.response?.data?.mensagem ||
              'Não foi possível buscar os filmes.'
          );
        }
      } finally {
        if (pedidoAtivo) {
          setPedidoDeBusca(null);
        }
      }
    }

    consultarFilmes();

    return () => {
      pedidoAtivo = false;
    };
  }, [pedidoDeBusca, carregando]);

  let conteudo;

  if (carregando || pedidoDeBusca !== null) {
    conteudo = <Carregando 
      mensagem={
        pedidoDeBusca !== null
        ? 'Procurando filmes...'
        : 'Buscando os filmes em alta...'
        }
      />;

  } else if (erro) {
    conteudo = <Text style={styles.erro}>{erro}</Text>;
  } else {
    conteudo = exibirFilmes()
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        {filmeSelecionado === null ? (
          <>
            <Cabecalho/>
            <Busca
              termo={termo}
              onTermoAlterado={setTermo}
              onBuscar={buscarFilmes}
              onLimpar={limparBusca}
            />
            <View style={styles.areaFilmes}>
              {conteudo}
            </View>
            <Creditos/>
          </>
          ):(
            <DetalhesFilme
              id={filmeSelecionado}
              onVoltar={() => setFilmeSelecionado(null)}
            />
        )}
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
    color: '#FF746C',
    textAlign: 'center',
  },
  textoNotFound:{
    marginVertical: 8,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F2F5F6',
  }
});