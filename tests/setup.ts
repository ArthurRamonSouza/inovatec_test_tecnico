import "dotenv/config";
import { beforeAll, afterAll } from "vitest";
import { prisma } from "../src/database/orm";

beforeAll(async () => {
  await prisma.$connect();
});

afterAll(async () => {
  await prisma.$disconnect();
});
