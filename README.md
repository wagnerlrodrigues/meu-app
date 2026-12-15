# Meu App — Supabase (tabela `alunos`)

Integração com o Supabase seguindo o Roteiro Prático da disciplina de
Programação Comercial (IFPI): listar, detalhar, cadastrar, editar e
remover alunos.

## Como conectar ao seu Supabase

1. **Crie a tabela** — no Dashboard do Supabase, abra **SQL Editor**,
   crie uma nova consulta e execute o conteúdo de
   [`supabase/schema.sql`](supabase/schema.sql). Atenção: ele começa com
   `DROP TABLE IF EXISTS`, ou seja, apaga a tabela `alunos` atual se
   ela já existir.
2. **(Opcional) Povoa com 10 alunos** — execute
   [`supabase/seed.sql`](supabase/seed.sql) no mesmo SQL Editor.
3. **Configure o `.env`** — copie `.env.example` para `.env` na raiz do
   projeto e preencha:
   - `EXPO_PUBLIC_SUPABASE_URL`: Project Settings > Data API, **sem** o
     trecho final `/rest/v1/`.
   - `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Project Settings > API Keys
     > Publishable key.
4. **Instale e rode**:

   ```bash
   npm install
   npx expo start -c
   ```

   O `-c` limpa o cache — necessário sempre que o `.env` muda, senão as
   variáveis ficam `undefined`.

Sem o `.env` preenchido o app abre normalmente e a tela **Alunos**
mostra o passo que falta, em vez de quebrar.

## Onde está cada parte do roteiro

| Roteiro | Arquivo |
| --- | --- |
| Cliente Supabase (`src/database/supabase.js`) | `src/database/supabase.ts` |
| Operações na tabela `alunos` | `src/database/alunos.ts` |
| Listagem (Principal) + remover | `src/app/alunos/index.tsx` |
| Detalhe de um aluno | `src/app/alunos/[id]/index.tsx` |
| Cadastro (AdicionarAluno) | `src/app/alunos/novo.tsx` |
| Edição (policy de UPDATE) | `src/app/alunos/[id]/editar.tsx` |
| SQL da tabela + RLS | `supabase/schema.sql` |
| SQL dos 10 registros iniciais | `supabase/seed.sql` |

O projeto é TypeScript, então os exemplos em JavaScript do roteiro foram
adaptados para `.ts`/`.tsx` usando o alias `@/` já configurado. A lista
recarrega ao voltar do cadastro/edição (`useFocusEffect`), resolvendo a
limitação apontada no fim do roteiro. As policies de RLS são públicas
para os testes em sala de aula — não use assim em produção.

---

# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
