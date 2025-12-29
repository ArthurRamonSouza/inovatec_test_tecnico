import { Role } from "@prisma/client";
import z from "zod";

const passwordSchema = z
  .string()
  .min(1, "Senha é obrigatória")
  .min(8, "Senha deve ter no mínimo 8 caracteres")
  .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
  .regex(/[a-z]/, "Senha deve conter pelo menos uma letra minúscula")
  .regex(/[0-9]/, "Senha deve conter pelo menos um número")
  .regex(/[^A-Za-z0-9]/, "Senha deve conter pelo menos um caractere especial");

export const IdParamSchema = z.object({
  id: z.coerce
    .number("ID deve ser um número")
    .int("ID deve ser um número inteiro")
    .positive("ID deve ser um número positivo"),
});

export const PaginationSchema = z.object({
  page: z.coerce
    .number("Página deve ser um número")
    .int("Página deve ser um número inteiro")
    .min(1, "Página deve ser maior ou igual a 1")
    .default(1),
  limit: z.coerce
    .number("Limite deve ser um número")
    .int("Limite deve ser um número inteiro")
    .min(1, "Limite deve ser maior ou igual a 1")
    .max(100, "Limite deve ser menor ou igual a 100")
    .default(10),
});

export const CreateUserSchema = z.object({
  name: z
    .string()
    .min(1, "Nome é obrigatório")
    .min(2, "Nome deve ter no mínimo 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres"),
  email: z
    .email("Email em formato inválido"),
  password: passwordSchema,
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter no mínimo 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres")
    .optional(),
  email: z
    .email("Email em formato inválido")
    .optional(),
  password: passwordSchema.optional(),
});

export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

export const UserFiltersSchema = z.object({
    name: z.string().optional(),
    email: z.email().optional(),
    role: z.enum(Role).optional(),
  });

export type UserFiltersInput = z.infer<typeof UserFiltersSchema>;