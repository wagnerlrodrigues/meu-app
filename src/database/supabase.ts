import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

// As variáveis vêm do arquivo .env na raiz do projeto (veja .env.example).
// Depois de criar ou editar o .env, reinicie o Expo com: npx expo start -c
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim()
  // Aceita a URL copiada do painel mesmo se vier com /rest/v1/ no final.
  .replace(/\/rest\/v1\/?$/, "")
  .replace(/\/$/, "");
const supabaseKey =
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes("sua_url_aqui") &&
    !supabaseKey.includes("sua_chave_aqui"),
);

// Sem .env configurado o cliente fica null (em vez de quebrar o app na
// abertura) e as telas mostram o passo que falta.
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseKey as string, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export function getSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      "Supabase não configurado. Copie .env.example para .env, preencha " +
        "EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY " +
        "e reinicie com npx expo start -c.",
    );
  }
  return supabase;
}
