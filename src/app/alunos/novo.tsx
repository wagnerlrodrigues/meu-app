import { useRouter } from "expo-router";

import AlunoForm from "@/components/AlunoForm";
import { adicionarAluno } from "@/database/alunos";

export default function NovoAluno() {
  const router = useRouter();

  return (
    <AlunoForm
      submitLabel="Salvar"
      onSubmit={async (aluno) => {
        await adicionarAluno(aluno);
        // Ao voltar, a lista recarrega sozinha (useFocusEffect).
        router.back();
      }}
    />
  );
}
