import { Link, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Text>Tela Inicial</Text>

      <Button
        title="Alunos (Supabase)"
        onPress={() => router.push("/alunos")}
      />

      {/* Opção 1: Via componente Link */}
      <Link href="/sobre" style={{ color: "blue" }}>
        Ir para Sobre (via Link)
      </Link>

      {/* Opção 2: Via código (ex: após clicar em um botão ou fazer login) */}
      <Button
        title="Ir para Sobre (via Router)"
        onPress={() => router.push("/sobre")}
      />
    </View>
  );
}
