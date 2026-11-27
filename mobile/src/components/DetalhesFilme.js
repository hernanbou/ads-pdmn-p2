import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Carregando from './Carregando';
import Provedores from './Provedores';

import backendClient from '../utils/backendClient';
import { formatarDuracao, formatarNota } from '../utils/formatacao';

export default function DetalhesFilme({ id, onVoltar }) {
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;

    async function carregarFilme() {
      setCarregando(true);
      setErro(null);
      setFilme(null);

      try {
        const resposta = await backendClient.get('/filme', {
          params: { id },
        });

        if (ativo) {
          setFilme(resposta.data);
        }
      } catch (falha) {
        if (ativo) {
          setErro(
            falha.response?.data?.mensagem ||
              'Não foi possível carregar os detalhes.'
          );
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarFilme();

    return () => {
      ativo = false;
    };
  }, [id]);

  let conteudo = null;

  if (carregando) {
    conteudo = <Carregando mensagem="Carregando os detalhes..." />;
  } else if (erro) {
    conteudo = <Text style={styles.erro}>{erro}</Text>;
  } else if (filme) {
    const linhaInformacoes = [filme.ano, formatarDuracao(filme.duracao)]
      .concat(filme.generos)
      .filter(Boolean)
      .join(' · ');

    conteudo = (
      <ScrollView style={styles.rolagem}>
        {filme.fundo ? (
          <Image
            source={{ uri: filme.fundo }}
            style={styles.fundo}
            resizeMode="cover"
          />
        ) : null}

        <View style={styles.dados}>
          {filme.poster ? (
            <Image
              source={{ uri: filme.poster }}
              style={styles.poster}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.poster, styles.semPoster]}>
              <Text style={styles.textoSemPoster}>Sem pôster</Text>
            </View>
          )}

          <Text style={styles.titulo}>{filme.titulo}</Text>

          {linhaInformacoes ? (
            <Text style={styles.informacoes}>{linhaInformacoes}</Text>
          ) : null}

          <Text style={styles.nota}>{formatarNota(filme.nota)}</Text>

          <Text style={styles.tituloSecao}>Sinopse</Text>
          <Text style={styles.texto}>
            {filme.sinopse ?? 'Sinopse indisponível.'}
          </Text>

          <View style={styles.secaoOndeAssistir}>
            <Text style={styles.tituloOndeAssistir}>
              Onde assistir no Brasil
            </Text>

            {filme.ondeAssistir.assinatura.length === 0 &&
              filme.ondeAssistir.aluguel.length === 0 &&
              filme.ondeAssistir.compra.length === 0 && (
                <Text style={styles.texto}>
                  Este filme não está disponível em nenhum serviço no Brasil no momento.
                </Text>
              )}

            <Provedores
              titulo="Assinatura"
              provedores={filme.ondeAssistir.assinatura}
            />

            <Provedores
              titulo="Aluguel"
              provedores={filme.ondeAssistir.aluguel}
            />

            <Provedores
              titulo="Compra"
              provedores={filme.ondeAssistir.compra}
            />

            <Text style={styles.creditoJustWatch}>
              Dados de disponibilidade: JustWatch
            </Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.botaoVoltar} onPress={onVoltar}>
        <Text style={styles.textoVoltar}>‹ Voltar</Text>
      </Pressable>

      {conteudo}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171A4A',
  },
  botaoVoltar: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textoVoltar: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFEE8C',
  },
  rolagem: {
    flex: 1,
  },
  fundo: {
    width: '100%',
    height: 180,
  },
  dados: {
    padding: 16,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 6,
  },
  semPoster: {
    backgroundColor: '#526174',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoSemPoster: {
    color: '#171A4A',
  },
  titulo: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F2F5F6',
  },
  informacoes: {
    marginTop: 4,
    color: '#F2F5F6',
  },
  nota: {
    marginTop: 6,
    color: '#928E85',
  },
  tituloSecao: {
    marginTop: 20,
    marginBottom: 4,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F2F5F6',
  },
  texto: {
    fontSize: 16,
    lineHeight: 23,
    color: '#928E85',
  },
  erro: {
    padding: 16,
    color: '#FF746C',
  },
  secaoOndeAssistir: {
    marginTop: 16,
  },
  tituloOndeAssistir: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#F2F5F6',
  },
  creditoJustWatch: {
    marginTop: 12,
    fontSize: 11,
    fontStyle: 'italic',
    color: '#526174',
  },
});