import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Início" }} />
      <Stack.Screen name="sobre" options={{ title: "Sobre" }} />
      <Stack.Screen name="alunos/index" options={{ title: "Alunos" }} />
      <Stack.Screen name="alunos/novo" options={{ title: "Novo aluno" }} />
      <Stack.Screen
        name="alunos/[id]/index"
        options={{ title: "Detalhe do aluno" }}
      />
      <Stack.Screen
        name="alunos/[id]/editar"
        options={{ title: "Editar aluno" }}
      />
    </Stack>
  );
}
