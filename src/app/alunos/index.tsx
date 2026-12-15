import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  formatarMedia,
  listarAlunos,
  removerAluno,
  type Aluno,
} from "@/database/alunos";
import { isSupabaseConfigured } from "@/database/supabase";

export default function ListaAlunos() {
  const router = useRouter();
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [confirmandoRemocaoId, setConfirmandoRemocaoId] = useState<
    number | null
  >(null);

  const fetchAlunos = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setCarregando(false);
      return;
    }
    try {
      setErro(null);
      setAlunos(await listarAlunos());
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao buscar os alunos.");
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  // Recarrega toda vez que a tela ganha foco (ao abrir e ao voltar do
  // cadastro/edição), então a lista nunca fica desatualizada.
  useFocusEffect(
    useCallback(() => {
      fetchAlunos();
    }, [fetchAlunos]),
  );

  async function handleRemover(id: number) {
    try {
      await removerAluno(id);
      setConfirmandoRemocaoId(null);
      await fetchAlunos();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao remover o aluno.");
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Supabase não configurado</Text>
        <Text>
          Copie o arquivo .env.example para .env na raiz do projeto,
          preencha EXPO_PUBLIC_SUPABASE_URL e
          EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY com os dados do seu projeto
          no Supabase e reinicie com npx expo start -c.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button
        title="Novo aluno"
        onPress={() => router.push("/alunos/novo")}
      />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {carregando ? (
        <ActivityIndicator style={styles.carregando} />
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => String(item.id)}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                fetchAlunos();
              }}
            />
          }
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Nenhum aluno encontrado. Cadastre o primeiro em “Novo aluno”
              ou rode o supabase/seed.sql no SQL Editor.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Pressable
                style={styles.itemInfo}
                onPress={() =>
                  router.push({
                    pathname: "/alunos/[id]",
                    params: { id: String(item.id) },
                  })
                }
              >
                <Text style={styles.nome}>{item.nome}</Text>
                <Text>
                  CPF: {item.cpf} · Média: {formatarMedia(item.media)}
                </Text>
              </Pressable>

              {confirmandoRemocaoId === item.id ? (
                <View style={styles.acoes}>
                  <Button
                    title="Confirmar exclusão"
                    color="#b00020"
                    onPress={() => handleRemover(item.id)}
                  />
                  <Button
                    title="Cancelar"
                    onPress={() => setConfirmandoRemocaoId(null)}
                  />
                </View>
              ) : (
                <Button
                  title="Remover"
                  onPress={() => setConfirmandoRemocaoId(item.id)}
                />
              )}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
  },
  carregando: {
    marginTop: 24,
  },
  erro: {
    color: "#b00020",
  },
  vazio: {
    marginTop: 24,
    textAlign: "center",
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    gap: 8,
  },
  itemInfo: {
    gap: 2,
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },
  acoes: {
    flexDirection: "row",
    gap: 8,
  },
});
