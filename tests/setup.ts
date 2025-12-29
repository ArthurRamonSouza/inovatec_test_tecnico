import "dotenv/config";
import { beforeAll, afterAll } from "vitest";
import { prisma } from "../src/database/orm";

beforeAll(async () => {
  await prisma.user.deleteMany()
});

afterAll(async () => {
  await prisma.$disconnect();
});
