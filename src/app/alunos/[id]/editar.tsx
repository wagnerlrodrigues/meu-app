import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import AlunoForm from "@/components/AlunoForm";
import {
  atualizarAluno,
  buscarAluno,
  type Aluno,
} from "@/database/alunos";

export default function EditarAluno() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const alunoId = Number(id);

  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    buscarAluno(alunoId)
      .then(setAluno)
      .catch((e) =>
        setErro(e instanceof Error ? e.message : "Erro ao buscar o aluno."),
      );
  }, [alunoId]);

  if (erro) {
    return (
      <View style={styles.container}>
        <Text style={styles.erro}>{erro}</Text>
      </View>
    );
  }

  if (!aluno) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <AlunoForm
      initialValues={{
        nome: aluno.nome,
        cpf: aluno.cpf,
        data_nascimento: aluno.data_nascimento,
        media:
          aluno.media === null
            ? ""
            : String(Number(aluno.media)).replace(".", ","),
      }}
      submitLabel="Salvar alterações"
      onSubmit={async (dados) => {
        await atualizarAluno(alunoId, dados);
        router.back();
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  erro: {
    color: "#b00020",
  },
});
