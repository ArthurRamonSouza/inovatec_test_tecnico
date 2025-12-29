import request from "supertest";
import { describe, it, expect, beforeAll } from "vitest";
import app from "../../src/app.js";
import { prisma } from "../../src/database/orm.js";
import bcrypt from "bcrypt";
import { Role } from "@prisma/client";
import { z } from "zod";

const RoleSchema = z.enum([Role.ADMIN, Role.COMMON])
const LoginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.number(),
    email: z.string(),
    role: RoleSchema
  })
});
type LoginResponse = z.infer<typeof LoginResponseSchema>;
let loginRes: LoginResponse;

beforeAll(async () => {
  await prisma.user.deleteMany()

  const passwordHash: string = await bcrypt.hash("Senha@123", 10);
  await prisma.user.create({
    data: {
      name: "Pedro Bravim",
      email: "bravim@adm.com",
      password: passwordHash,
      role: Role.ADMIN
    }
  });

  const response = await request(app)
    .post("/login")
    .send({
      email: "bravim@adm.com",
      password: "Senha@123"
    });

  loginRes = LoginResponseSchema.parse(response.body);
})

describe("Users E2E", () => {
  it("should create a user", async () => {
    const response = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${loginRes.token}`)
      .send({
        name: "Arthur",
        email: "arthur@common.com",
        password: "Senha@123"
      })

    console.log("Response status:", response.status);
    console.log("Response body:", response.body);

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty("id")
    expect(response.body.email).toBe("arthur@common.com")
    expect(response.body).not.toHaveProperty("password")
  })
})
