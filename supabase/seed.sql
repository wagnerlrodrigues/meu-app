-- Roteiro Prático — Supabase com React Native (Expo)
-- Parte 1, passo 2: povoando o banco com 10 registros iniciais.
-- Execute no Dashboard do Supabase > SQL Editor, depois do schema.sql.
-- O ON CONFLICT evita erro de CPF duplicado se rodar mais de uma vez.

INSERT INTO public.alunos (nome, cpf, data_nascimento, media) VALUES
  ('Ana Clara Silva',       '111.222.333-44', '2005-03-14', 8.7),
  ('Bruno Henrique Costa',  '222.333.444-55', '2004-11-22', 7.4),
  ('Camila Oliveira Santos','333.444.555-66', '2006-01-09', 9.2),
  ('Diego Ferreira Lima',   '444.555.666-77', '2005-07-30', 6.5),
  ('Eduarda Rocha Pereira', '555.666.777-88', '2004-05-18', 8.0),
  ('Felipe Martins Souza',  '666.777.888-99', '2006-09-03', 5.8),
  ('Gabriela Almeida Nunes','777.888.999-00', '2005-12-25', 9.6),
  ('Henrique Barbosa Dias', '888.999.000-11', '2004-02-11', 7.1),
  ('Isabela Ribeiro Castro', '999.000.111-22', '2006-04-27', 8.9),
  ('João Pedro Mendes',     '123.456.789-01', '2005-08-15', 6.9)
ON CONFLICT (cpf) DO NOTHING;
