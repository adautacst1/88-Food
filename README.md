# 88 Food

Plataforma web de delivery de alimentos, inspirada em sistemas como iFood e 99 Food, desenvolvida para a disciplina de Desenvolvimento de Software para Web.

A aplicação conecta três perfis de usuário — **Cliente**, **Restaurante** e **Administrador** — permitindo cadastro e navegação por restaurantes e cardápios, montagem de carrinho, finalização de pedidos, gestão de produtos e pedidos pelo restaurante, e administração geral da plataforma (aprovação de restaurantes, categorias, clientes e pedidos).

## Integrantes

- Adauta Costa Aragão Freire
- Lucas Rodrigues de Azevedo

## Tecnologias utilizadas

- **Next.js (App Router)** — frontend e backend na mesma aplicação, com rotas de API em `src/app/api`
- **JavaScript** (sem TypeScript)
- **Bootstrap 5** + Bootstrap Icons — interface visual
- **Prisma ORM** + **SQLite** — persistência de dados
- **JWT (jsonwebtoken)** — autenticação
- **bcryptjs** — hash de senhas (implementação em JS puro, compatível com o algoritmo bcrypt, sem dependências nativas de compilação)
- **Zod** — validação de dados de entrada
- **Swagger / OpenAPI 3.0** — documentação completa da API (`docs/openapi.yaml`, visível de forma interativa em `/docs`)

## Arquitetura

A aplicação é um monólito Next.js, mas com separação lógica clara entre frontend e backend:

```
src/
  app/                  Rotas (App Router): paginas publicas e dos 3 fluxos (cliente/restaurante/admin) + rotas de API
    api/                Route handlers finos: apenas parseiam a requisicao e chamam um controller
    docs/               Pagina que renderiza a documentacao Swagger/OpenAPI (Swagger UI)
  server/
    controllers/        Recebem request, validam entrada (Zod) e chamam services
    services/           Regras de negocio (permissoes, calculo de totais, transicoes de status)
    repositories/        Unico lugar que fala com o Prisma Client
    middlewares/         withAuth (autenticacao/autorizacao) e parseQuery (paginacao/filtros)
  lib/                  Helpers puros: prisma client singleton, jwt, hashing helper de auth, validations (Zod), respostas de API padronizadas
  components/           Componentes React reutilizaveis, organizados por dominio (common/admin/restaurant/client)
  context/              AuthContext, CartContext (Context API) + Providers
  hooks/                useAuth, useCart
  services/             Camada de chamada a API a partir do frontend (fetch wrapper + services por entidade)
prisma/
  schema.prisma         Modelo de dados
  seed.js               Massa de dados inicial
docs/
  openapi.yaml          Especificacao OpenAPI 3.0 completa da API (fonte de verdade da documentacao)
```

Fluxo de uma requisicao de API: `route.js` (parse) → `controller` (auth/validacao) → `service` (regra de negocio) → `repository` (Prisma) → banco SQLite.

## Perfis e permissões

| Perfil | Principais permissões |
|---|---|
| **Cliente** | Cadastro/login, ver restaurantes aprovados, ver cardápios/produtos, carrinho, finalizar pedidos, ver histórico e status dos próprios pedidos, editar perfil |
| **Restaurante** | Login apenas se aprovado, CRUD dos próprios produtos, ver/atualizar status dos próprios pedidos, editar dados do próprio restaurante, ver analytics simples |
| **Administrador** | Aprovar/rejeitar restaurantes, editar/bloquear/excluir restaurantes, listar/bloquear/excluir clientes, CRUD de categorias, ver todos os pedidos, analytics da plataforma |

O controle de acesso acontece em duas camadas: no backend (middleware `withAuth` + verificação de papel/dono em cada `service`) e no frontend (`ProtectedRoute`, que redireciona usuários sem permissão).

## Como rodar o projeto localmente

### Pré-requisitos

- Node.js 18+ instalado

### Passo a passo

```bash
# 1. instalar dependências
npm install

# 2. configurar variáveis de ambiente
cp .env.example .env
# edite .env se quiser trocar o JWT_SECRET

# 3. criar o banco SQLite e aplicar o schema
npx prisma migrate dev --name init

# 4. popular o banco com dados de teste
npx prisma db seed

# 5. iniciar o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:3000**.

A documentação interativa da API (Swagger UI) fica em **http://localhost:3000/docs**, lendo o arquivo `docs/openapi.yaml` (também disponível estaticamente em `/openapi.yaml`).

## Variáveis de ambiente (`.env.example`)

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="troque-este-segredo"
```

## Usuários de teste (criados pelo seed)

Todas as senhas são `123456`.

| Perfil | E-mail | Observação |
|---|---|---|
| Administrador | admin@88food.com | Acesso total ao painel admin |
| Cliente | cliente@88food.com | Possui pedidos de exemplo |
| Cliente | cliente2@88food.com | Possui pedidos de exemplo |
| Restaurante aprovado | restaurante@88food.com | Burger House — pode logar e gerenciar produtos/pedidos |
| Restaurante aprovado | restaurante2@88food.com | Doce Vida Confeitaria |
| Restaurante pendente | pendente@88food.com | Login bloqueado até aprovação do admin |
| Restaurante rejeitado | rejeitado@88food.com | Login bloqueado (status rejeitado) |

## Principais rotas da API

Todas as rotas privadas exigem header `Authorization: Bearer <token>`. Especificação completa (schemas, request bodies, respostas e códigos de status) em `docs/openapi.yaml` / `/docs`.

- `POST /api/auth/register/cliente`, `POST /api/auth/register/restaurante`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET|POST /api/restaurantes`, `GET|PUT|DELETE /api/restaurantes/:id`, `PATCH /api/restaurantes/:id/aprovar`, `PATCH /api/restaurantes/:id/rejeitar`
- `GET|POST /api/produtos`, `GET|PUT|DELETE /api/produtos/:id`, `GET /api/restaurantes/:id/produtos`
- `GET|POST /api/categorias`, `PUT|DELETE /api/categorias/:id`
- `GET|POST /api/pedidos`, `GET /api/pedidos/:id`, `PATCH /api/pedidos/:id/status`
- `GET /api/clientes`, `GET|DELETE /api/clientes/:id`, `PATCH /api/clientes/:id/bloquear`

Todas as respostas de erro seguem o formato `{ "message": "...", "statusCode": 404 }`, com códigos HTTP coerentes (200/201/204/400/401/403/404/409/500).

## Autenticação

- Senhas armazenadas com hash (bcryptjs, 10 salt rounds), nunca em texto puro.
- Login retorna um JWT assinado (`JWT_SECRET`, expiração 7 dias) contendo `userId`, `papel` e dados básicos.
- O frontend guarda o token em `localStorage` e o envia em todas as chamadas autenticadas via `Authorization: Bearer`.
- O backend valida o token e o papel do usuário em cada rota privada (`src/lib/auth.js` + `src/server/middlewares/withAuth.js`).
- Restaurantes com status `PENDENTE`, `REJEITADO` ou `BLOQUEADO` não conseguem fazer login. Usuários com status `BLOQUEADO` também não.

## Documentação da API (Swagger / OpenAPI)

A especificação completa da API vive em `docs/openapi.yaml` (OpenAPI 3.0), cobrindo autenticação Bearer JWT, todas as tags (Auth, Restaurantes, Produtos, Categorias, Pedidos, Clientes), request bodies, respostas e schemas principais (`User`, `Cliente`, `Restaurante`, `Categoria`, `Produto`, `Pedido`, `ItemPedido`, `Error`). O mesmo arquivo é servido estaticamente em `/openapi.yaml` e renderizado de forma interativa (Swagger UI) na página `/docs` da própria aplicação.

## Checklist de requisitos acadêmicos

- [x] Aplicação Web completa (frontend + backend + banco de dados)
- [x] Next.js (App Router) + JavaScript
- [x] Bootstrap 5 aplicado em toda a interface
- [x] Banco SQLite via Prisma, com migrations e seed
- [x] Autenticação real (JWT + bcrypt)
- [x] Três perfis de usuário com controle de acesso real
- [x] Mais de três entidades relacionadas (User, Cliente, Restaurante, Categoria, Produto, Pedido, ItemPedido)
- [x] CRUD completo de Produtos e de Categorias
- [x] API REST com métodos HTTP e códigos de status coerentes
- [x] Tratamento consistente de erros (`{ message, statusCode }`)
- [x] Backend organizado em camadas (routes → controllers → services → repositories → middlewares)
- [x] Frontend modularizado em componentes reutilizáveis
- [x] Documentação Swagger/OpenAPI (`docs/openapi.yaml`, visível em `/docs`)
- [x] README completo com instruções de execução
- [x] `.env.example`

## Observação sobre execução local

Este projeto foi desenvolvido para ser executado **localmente** (não requer deploy). Basta seguir os passos da seção "Como rodar o projeto localmente" acima.
