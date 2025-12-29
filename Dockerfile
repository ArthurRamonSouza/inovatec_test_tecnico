# BUILD
FROM node:22.16.0-bookworm-slim AS builder
WORKDIR /app

# Atualiza o Linux
RUN apt-get update -y \
&& apt-get install -y openssl \
&& rm -rf /var/lib/apt/lists/*

# Ativa o pnpm
RUN corepack enable && corepack prepare pnpm@10.12.4 --activate

# Instala as dependências
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copia o projeto e as configurações
COPY tsconfig.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
COPY src ./src

# Prisma Client
RUN pnpm prisma generate

# Build do projeto
RUN pnpm build:prod

# RUNTIME
FROM node:22.16.0-bookworm-slim
WORKDIR /app

RUN apt-get update \
  && apt-get install -y openssl \
  && rm -rf /var/lib/apt/lists/*
RUN corepack enable && corepack prepare pnpm@10.12.4 --activate

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --prod --frozen-lockfile

# Copia arquivos necessários do builder
COPY --from=builder /app/prisma.config.ts ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/package.json ./

EXPOSE 3000

# Comando que roda as migrations e inicia o app
CMD ["sh", "-c", "pnpm prisma migrate deploy && node dist/server.js"]
