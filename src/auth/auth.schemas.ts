import { Role } from "@prisma/client";
import z from "zod";

export const UserLoginSchema = z.object({
  email: z.email(),
  password: z.string(),
});
export type UserLoginInput = z.infer<typeof UserLoginSchema>;

export const TokenPayloadSchema = z.object({
  id: z.number(),
  email: z.email(),
  role: z.enum(Role),
});
export type TokenPayload = z.infer<typeof TokenPayloadSchema>;