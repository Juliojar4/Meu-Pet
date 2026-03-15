import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export const signupSchema = z
  .object({
    nome_completo: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
    email: z.string().email("Email inválido"),
    telefone: z.string().optional(),
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Senhas não coincidem",
    path: ["confirmPassword"],
  });

export const petSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  especie: z.enum(["CACHORRO", "GATO", "OUTRO"]),
  raca: z.string().optional(),
  sexo: z.enum(["MACHO", "FEMEA"]),
  data_nascimento: z.string().min(1, "Data de nascimento é obrigatória"),
  peso: z.number().optional(),
  cor: z.string().optional(),
  sobre: z.string().optional(),
});
