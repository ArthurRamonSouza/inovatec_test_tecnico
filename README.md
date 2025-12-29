# Teste Técnico – Desenvolvedor Backend

## Objetivo

Este teste tem como objetivo avaliar conhecimentos fundamentais em desenvolvimento backend, **TypeScript**, organização de código, **validação de dados**, **paginação** e **controle simples de autorização**.

---

## Tecnologias Obrigatórias

- **Node.js**
- **TypeScript**
- **PostgreSQL**
- **Git**

## Tecnologias Recomendadas (não obrigatórias)

- **Framework:** Express ou Fastify
- **ORM / Query Builder:** Prisma, TypeORM, Sequelize ou Knex
- **Validação por schemas:** Zod, Joi ou class-validator
- **Autenticação:** JWT
- **Hash de senha:** bcrypt
- **dotenv**

---

## Descrição do Desafio

Desenvolver uma **API REST** para gerenciamento de usuários, contemplando:

- CRUD de usuários
- Paginação na listagem
- Validação de dados com schemas
- Autenticação e autorização simples por perfil

---

## Estrutura do Usuário

```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "123456",
  "role": "admin"
}
```

### Regras

- O **e-mail** deve ser único
- A **senha** deve ser armazenada utilizando hash
- O campo **role** deve aceitar apenas:
  - `admin`
  - `common`

---

## Autenticação e Autorização

### Autenticação

- Implementar endpoint de **login**
- Retornar um **token JWT**

### Autorização (controle simples)

#### Admin pode:
- Criar usuários
- Listar todos os usuários
- Atualizar qualquer usuário
- Remover usuários

#### Usuário comum pode:
- Visualizar apenas seus próprios dados
- Atualizar apenas seus próprios dados
- Não pode remover usuários

> **Nota:** O controle de acesso deve ser implementado via **middleware**.

---

## Endpoints Esperados

### Autenticação

| Método | Rota     | Descrição            |
|--------|----------|----------------------|
| POST   | `/login` | Autenticar usuário   |

### Usuários

| Método | Rota          | Descrição                          | Permissão              |
|--------|---------------|------------------------------------|------------------------|
| POST   | `/users`      | Criar usuário                      | Admin                  |
| GET    | `/users`      | Listar usuários (com paginação)    | Admin                  |
| GET    | `/me`         | Buscar dados do próprio usuário    | Admin / Common         |
| GET    | `/users/:id`  | Buscar usuário por ID              | Admin / Próprio usuário|
| PUT    | `/users/:id`  | Atualizar usuário                  | Admin / Próprio usuário|
| DELETE | `/users/:id`  | Remover usuário                    | Admin                  |

---

## Paginação

A listagem de usuários deve aceitar os seguintes parâmetros:

```
GET /users?page=1&limit=10
```

### Exemplo de Resposta

```json
{
  "page": 1,
  "limit": 10,
  "total": 42,
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "role": "admin"
    }
  ]
}
```

---

## Validação com Schemas

Todos os endpoints devem validar:

- **Body**
- **Params**
- **Query** (quando aplicável)

Utilize schemas para garantir a integridade dos dados e retorne mensagens de erro claras e objetivas.

### Exemplos de Validação

- Campos obrigatórios ausentes
- Email em formato inválido
- Senha com tamanho mínimo
- Perfil (role) inválido

---

## Banco de Dados

- Utilizar **PostgreSQL**
- Criar **migrations** ou script SQL

---

## Configuração do Ambiente

Inclua um arquivo `.env.example` com as variáveis de ambiente necessárias.

### Exemplo

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/teste_tecnico
JWT_SECRET=your_secret_key
PORT=3000
```

---

## Execução do Projeto

O projeto deve ser executado com os seguintes comandos:

```bash
npm install
npm run migrate
npm run dev
```

---

## Critérios de Avaliação

- Organização do projeto
- Clareza e legibilidade do código
- Uso correto do TypeScript
- Implementação da paginação
- Validação via schemas
- Autorização por perfil
- Tratamento de erros
- Commits claros e objetivos

---

## Diferenciais

- Docker / Docker Compose
- Testes automatizados
- Documentação com Swagger / OpenAPI

---

## Entrega

1. Subir o projeto em um **repositório Git público**
2. Garantir que o projeto execute conforme as instruções
3. Incluir este **README** no repositório
4. Enviar o link conforme orientado no processo seletivo

---

## Considerações Finais

Se alguma funcionalidade não for implementada, explique brevemente o motivo.

Decisões técnicas podem ser documentadas no README ou em comentários no código.

---

**Referências Bibliográficas**
* [How to set up TypeScript with Express](https://kinsta.com/blog/express-typescript/)
* [Centralized Recommendations for TSConfig bases](https://github.com/tsconfig/bases)
* [Crie arquivos .gitignore úteis para o seu projeto](https://www.toptal.com/developers/gitignore)
* [A Pirâmide de teste e os Testes end-to-end](https://medium.com/gtsw/a-pir%C3%A2mide-de-teste-e-os-testes-end-to-end-38f77ad3d137)
* [Vitest, Next Generation Testing Framework](https://vitest.dev)
* [Quickstart with Prisma ORM and Prisma Postgres](https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres)
* [tsoa OpenAPI-compliant Web APIs using TypeScript and Node](https://tsoa-community.github.io/docs/)