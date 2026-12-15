import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import type { AlunoInput } from "@/database/alunos";

type Props = {
  initialValues?: {
    nome: string;
    cpf: string;
    data_nascimento: string;
    media: string;
  };
  submitLabel: string;
  onSubmit: (aluno: AlunoInput) => Promise<void>;
};

function validar(
  nome: string,
  cpf: string,
  dataNascimento: string,
  media: string,
): string | null {
  if (!nome.trim() || !cpf.trim() || !dataNascimento.trim() || !media.trim()) {
    return "Preencha todos os campos.";
  }

  const cpfDigitos = cpf.replace(/\D/g, "");
  if (cpfDigitos.length !== 11) {
    return "CPF inválido: informe os 11 dígitos (ex: 123.456.789-00).";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dataNascimento.trim())) {
    return "Data de nascimento inválida: use o formato AAAA-MM-DD.";
  }
  const data = new Date(`${dataNascimento.trim()}T00:00:00`);
  if (Number.isNaN(data.getTime()) || data > new Date()) {
    return "Data de nascimento inválida.";
  }

  const mediaNumero = Number(media.replace(",", "."));
  if (Number.isNaN(mediaNumero) || mediaNumero < 0 || mediaNumero > 10) {
    return "Média inválida: informe um valor entre 0 e 10 (ex: 8,5).";
  }

  return null;
}

export default function AlunoForm({
  initialValues,
  submitLabel,
  onSubmit,
}: Props) {
  const [nome, setNome] = useState(initialValues?.nome ?? "");
  const [cpf, setCpf] = useState(initialValues?.cpf ?? "");
  const [dataNascimento, setDataNascimento] = useState(
    initialValues?.data_nascimento ?? "",
  );
  const [media, setMedia] = useState(initialValues?.media ?? "");
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  async function handleSalvar() {
    const erroValidacao = validar(nome, cpf, dataNascimento, media);
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setErro(null);
    setSalvando(true);
    try {
      await onSubmit({
        nome: nome.trim(),
        cpf: cpf.trim(),
        data_nascimento: dataNascimento.trim(),
        // Number(...replace) evita erro no banco se digitar vírgula (8,5).
        media: Number(media.replace(",", ".")),
      });
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao salvar o aluno.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nome completo"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="CPF (ex: 123.456.789-00)"
        value={cpf}
        onChangeText={setCpf}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Data de nascimento (AAAA-MM-DD)"
        value={dataNascimento}
        onChangeText={setDataNascimento}
      />
      <TextInput
        style={styles.input}
        placeholder="Média (ex: 8,5)"
        value={media}
        onChangeText={setMedia}
        keyboardType="decimal-pad"
      />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {salvando ? (
        <ActivityIndicator />
      ) : (
        <Button title={submitLabel} onPress={handleSalvar} />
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  erro: {
    color: "#b00020",
  },
});
