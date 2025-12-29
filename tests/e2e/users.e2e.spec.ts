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

let adminLoginRes: LoginResponse;
let commonLoginRes: LoginResponse;
let commonUserId: number;

beforeAll(async () => {
  await prisma.user.deleteMany()

  const passwordHash: string = await bcrypt.hash("Senha@123", 10);

  // Cria usuário ADMIN
  await prisma.user.create({
    data: {
      name: "Pedro Bravim",
      email: "bravim@adm.com",
      password: passwordHash,
      role: Role.ADMIN
    }
  });

  // Cria usuário COMMON
  const commonUser = await prisma.user.create({
    data: {
      name: "Psico",
      email: "psico@common.com",
      password: passwordHash,
      role: Role.COMMON
    }
  });
  commonUserId = commonUser.id;

  // Loga como ADMIN
  const adminResponse = await request(app)
    .post("/login")
    .send({
      email: "bravim@adm.com",
      password: "Senha@123"
    });
  adminLoginRes = LoginResponseSchema.parse(adminResponse.body);

  // Loga como COMMON
  const commonResponse = await request(app)
    .post("/login")
    .send({
      email: "psico@common.com",
      password: "Senha@123"
    });
  commonLoginRes = LoginResponseSchema.parse(commonResponse.body);
})

describe("Users E2E", () => {
  it("should create a user", async () => {
    const response = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${adminLoginRes.token}`)
      .send({
        name: "Arthur",
        email: "arthur@common.com",
        password: "Senha@123"
      })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty("id")
    expect(response.body.email).toBe("arthur@common.com")
    expect(response.body).not.toHaveProperty("password")
  })
})

describe("GET /users/me", () => {
  it("should return current user data when authenticated", async () => {
    const response = await request(app)
      .get("/users/me")
      .set("Authorization", `Bearer ${commonLoginRes.token}`)

    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty("id")
    expect(response.body.email).toBe("psico@common.com")
    expect(response.body.name).toBe("Psico")
    expect(response.body.role).toBe("COMMON")
    expect(response.body).not.toHaveProperty("password")
  })

  it("should return 401 when no token is provided", async () => {
    const response = await request(app)
      .get("/users/me")

    expect(response.status).toBe(401)
    expect(response.body).toHaveProperty("message")
  })
})

describe("Authorization - Forbidden", () => {
  it("should return 403 when COMMON user tries to access another user data", async () => {
    const response = await request(app)
      .get(`/users/${adminLoginRes.user.id}`)
      .set("Authorization", `Bearer ${commonLoginRes.token}`)

    expect(response.status).toBe(403)
    expect(response.body).toHaveProperty("message", "Forbidden")
  })

  it("should return 403 when COMMON user tries to delete a user", async () => {
    const response = await request(app)
      .delete(`/users/${commonUserId}`)
      .set("Authorization", `Bearer ${commonLoginRes.token}`)

    expect(response.status).toBe(403)
    expect(response.body).toHaveProperty("message", "Forbidden")
  })

  it("should allow COMMON user to access their own data via /users/:id", async () => {
    const response = await request(app)
      .get(`/users/${commonLoginRes.user.id}`)
      .set("Authorization", `Bearer ${commonLoginRes.token}`)

    expect(response.status).toBe(200)
    expect(response.body.email).toBe("psico@common.com")
  })

  it("should allow ADMIN to access any user via /users/:id", async () => {
    const response = await request(app)
      .get(`/users/${commonLoginRes.user.id}`)
      .set("Authorization", `Bearer ${adminLoginRes.token}`)

    expect(response.status).toBe(200)
    expect(response.body.email).toBe("psico@common.com")
  })
})
