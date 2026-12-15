import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  buscarAluno,
  formatarData,
  formatarMedia,
  removerAluno,
  type Aluno,
} from "@/database/alunos";

export default function DetalheAluno() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const alunoId = Number(id);

  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [confirmandoRemocao, setConfirmandoRemocao] = useState(false);

  const fetchAluno = useCallback(async () => {
    try {
      setErro(null);
      setAluno(await buscarAluno(alunoId));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao buscar o aluno.");
    } finally {
      setCarregando(false);
    }
  }, [alunoId]);

  useFocusEffect(
    useCallback(() => {
      fetchAluno();
    }, [fetchAluno]),
  );

  async function handleRemover() {
    try {
      await removerAluno(alunoId);
      router.back();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao remover o aluno.");
    }
  }

  if (carregando) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  if (erro || !aluno) {
    return (
      <View style={styles.container}>
        <Text style={styles.erro}>{erro ?? "Aluno não encontrado."}</Text>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{aluno.nome}</Text>
      <Text>ID: {aluno.id}</Text>
      <Text>CPF: {aluno.cpf}</Text>
      <Text>Data de Nascimento: {formatarData(aluno.data_nascimento)}</Text>
      <Text>Média: {formatarMedia(aluno.media)}</Text>

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      <View style={styles.acoes}>
        <Button
          title="Editar"
          onPress={() =>
            router.push({
              pathname: "/alunos/[id]/editar",
              params: { id: String(aluno.id) },
            })
          }
        />
        {confirmandoRemocao ? (
          <>
            <Button
              title="Confirmar exclusão"
              color="#b00020"
              onPress={handleRemover}
            />
            <Button
              title="Cancelar"
              onPress={() => setConfirmandoRemocao(false)}
            />
          </>
        ) : (
          <Button
            title="Remover"
            onPress={() => setConfirmandoRemocao(true)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
  },
  erro: {
    color: "#b00020",
  },
  acoes: {
    marginTop: 16,
    gap: 8,
  },
});
