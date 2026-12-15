import { getSupabase } from "@/database/supabase";

export type Aluno = {
  id: number;
  nome: string;
  cpf: string;
  data_nascimento: string; // AAAA-MM-DD
  media: number | null;
  created_at?: string;
};

export type AlunoInput = {
  nome: string;
  cpf: string;
  data_nascimento: string; // AAAA-MM-DD
  media: number;
};

// Listar todos os alunos
export async function listarAlunos(): Promise<Aluno[]> {
  const { data, error } = await getSupabase()
    .from("alunos")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// Buscar um único aluno pelo id
export async function buscarAluno(id: number): Promise<Aluno> {
  const { data, error } = await getSupabase()
    .from("alunos")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Adicionar um aluno
export async function adicionarAluno(aluno: AlunoInput): Promise<void> {
  const { error } = await getSupabase().from("alunos").insert([aluno]);

  if (error) throw new Error(error.message);
}

// Atualizar um aluno existente
export async function atualizarAluno(
  id: number,
  aluno: AlunoInput,
): Promise<void> {
  const { error } = await getSupabase()
    .from("alunos")
    .update(aluno)
    .eq("id", id);

  if (error) throw new Error(error.message);
}

// Remover um aluno pelo id
export async function removerAluno(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from("alunos")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
}

// --- Formatação para exibição ---

export function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split("-");
  if (!ano || !mes || !dia) return dataIso;
  return `${dia}/${mes}/${ano}`;
}

export function formatarMedia(media: number | null): string {
  if (media === null || media === undefined) return "—";
  return Number(media).toFixed(1).replace(".", ",");
}
