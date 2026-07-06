# 88 Food — Resumo Técnico

Documento de apoio à apresentação/avaliação do trabalho final, descrevendo a implementação real da aplicação **88 Food**.

## 1. Árvore real de pastas do projeto

```
88food-app/
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── jsconfig.json
├── next.config.js
├── docs/
│   └── openapi.yaml
├── public/
│   └── openapi.yaml
├── prisma/
│   ├── schema.prisma
│   └── seed.js
└── src/
    ├── app/
    │   ├── layout.js
    │   ├── page.js                          # Homepage
    │   ├── login/page.js
    │   ├── docs/page.js                     # Swagger UI
    │   ├── cadastro/
    │   │   ├── cliente/page.js
    │   │   └── restaurante/page.js
    │   ├── cliente/
    │   │   ├── page.js
    │   │   ├── categorias/page.js
    │   │   ├── restaurantes/page.js
    │   │   ├── restaurantes/[id]/page.js
    │   │   ├── produtos/[id]/page.js
    │   │   ├── carrinho/page.js
    │   │   ├── checkout/page.js
    │   │   ├── pedidos/page.js
    │   │   ├── pedidos/[id]/page.js
    │   │   └── perfil/page.js
    │   ├── restaurante/
    │   │   ├── page.js
    │   │   ├── produtos/page.js
    │   │   ├── produtos/novo/page.js
    │   │   ├── produtos/[id]/editar/page.js
    │   │   ├── meu-restaurante/page.js
    │   │   ├── pedidos/page.js
    │   │   ├── pedidos/[id]/page.js
    │   │   └── analytics/page.js
    │   ├── admin/
    │   │   ├── page.js
    │   │   ├── solicitacoes/page.js
    │   │   ├── restaurantes/page.js
    │   │   ├── clientes/page.js
    │   │   ├── categorias/page.js
    │   │   ├── pedidos/page.js
    │   │   └── analytics/page.js
    │   └── api/
    │       ├── auth/{register/cliente, register/restaurante, login, me}/route.js
    │       ├── restaurantes/route.js
    │       ├── restaurantes/[id]/route.js
    │       ├── restaurantes/[id]/aprovar/route.js
    │       ├── restaurantes/[id]/rejeitar/route.js
    │       ├── restaurantes/[id]/produtos/route.js
    │       ├── produtos/route.js
    │       ├── produtos/[id]/route.js
    │       ├── categorias/route.js
    │       ├── categorias/[id]/route.js
    │       ├── pedidos/route.js
    │       ├── pedidos/[id]/route.js
    │       ├── pedidos/[id]/status/route.js
    │       ├── clientes/route.js
    │       ├── clientes/[id]/route.js
    │       └── clientes/[id]/bloquear/route.js
    ├── components/
    │   ├── common/    (AppHeader, BottomNavigation, SearchBar, PrimaryButton, StatsCard,
    │   │               FilterChips, EmptyState, LoadingState, AlertMessage, StatusBadge,
    │   │               ProtectedRoute, BootstrapClient)
    │   ├── admin/     (RequestCard, RequestListItem, RestaurantRow, RestaurantsTable,
    │   │               ChecklistPanel, AdminStatsGrid)
    │   ├── restaurant/(ProductCard, OrderPreviewCard, SalesChart, TopDishBar,
    │   │               ProductForm, OrderStatusBadge)
    │   └── client/    (RestaurantCard, ProductDetailsCard, CartItem, ProductCardClient,
    │                   OrderCard, CategoryChip)
    ├── context/
    │   ├── AuthContext.js
    │   ├── CartContext.js
    │   └── Providers.js
    ├── hooks/
    │   ├── useAuth.js
    │   └── useCart.js
    ├── services/                            # camada de acesso à API (frontend)
    │   ├── api.js
    │   ├── authService.js
    │   ├── restauranteService.js
    │   ├── produtoService.js
    │   ├── categoriaService.js
    │   ├── pedidoService.js
    │   └── clienteService.js
    ├── lib/                                 # helpers de backend
    │   ├── prisma.js
    │   ├── jwt.js
    │   ├── auth.js
    │   ├── validations.js
    │   ├── apiResponse.js
    │   └── navItems.js
    ├── server/                              # backend em camadas
    │   ├── controllers/  (auth, restaurantes, produtos, categorias, pedidos, clientes)
    │   ├── services/     (auth, restaurante, produto, categoria, pedido, cliente)
    │   ├── repositories/ (user, cliente, restaurante, categoria, produto, pedido)
    │   └── middlewares/  (withAuth, parseQuery)
    └── styles/
        └── globals.css
```

## 2. Bibliotecas externas instaladas e para que servem

| Biblioteca | Uso no projeto |
|---|---|
| `next` (14.2.35) | Framework — App Router, rotas de página e rotas de API (`route.js`), build/dev server |
| `react` / `react-dom` | Base da UI (componentes, hooks, Context API) |
| `@prisma/client` | Client gerado a partir do `schema.prisma`, usado nos `repositories` para falar com o SQLite |
| `prisma` (devDependency) | CLI para migrations (`migrate dev`), geração do client (`generate`) e seed |
| `bcryptjs` | Hash e verificação de senhas (implementação em JS puro do algoritmo bcrypt, evita dependências nativas de compilação) |
| `jsonwebtoken` | Geração e verificação dos tokens JWT usados na autenticação |
| `zod` | Validação de schemas de entrada em todas as rotas (`src/lib/validations.js`) |
| `bootstrap` | Framework CSS — grid, botões, cards, tabelas, formulários, modais |
| `bootstrap-icons` | Ícones usados nos botões, badges e navegação inferior |

> A biblioteca `openai` foi removida do projeto. A documentação da API é feita via **Swagger/OpenAPI** (`docs/openapi.yaml`), que não tem relação com a OpenAI — são coisas diferentes.

## 3. Principais páginas implementadas

**Públicas**: Homepage (`/`), Login (`/login`), Cadastro de Cliente (`/cadastro/cliente`), Solicitação de Cadastro de Restaurante (`/cadastro/restaurante`), Documentação da API (`/docs`).

**Cliente**: Início (`/cliente`), Categorias (`/cliente/categorias`), Restaurantes (`/cliente/restaurantes`), Cardápio do restaurante (`/cliente/restaurantes/[id]`), Detalhes do produto (`/cliente/produtos/[id]`), Carrinho (`/cliente/carrinho`), Checkout (`/cliente/checkout`), Meus pedidos (`/cliente/pedidos`), Detalhes do pedido (`/cliente/pedidos/[id]`), Perfil (`/cliente/perfil`).

**Restaurante**: Painel (`/restaurante`), Produtos (`/restaurante/produtos`), Novo produto (`/restaurante/produtos/novo`), Editar produto (`/restaurante/produtos/[id]/editar`), Meu restaurante (`/restaurante/meu-restaurante`), Pedidos recebidos (`/restaurante/pedidos`), Detalhes do pedido (`/restaurante/pedidos/[id]`), Análises (`/restaurante/analytics`).

**Administrador**: Painel (`/admin`), Solicitações de cadastro (`/admin/solicitacoes`), Restaurantes (`/admin/restaurantes`), Clientes (`/admin/clientes`), Categorias (`/admin/categorias`), Pedidos (`/admin/pedidos`), Análises (`/admin/analytics`).

## 4. Principais componentes implementados

- **Comuns**: `AppHeader`, `BottomNavigation`, `SearchBar`, `PrimaryButton`, `StatsCard`, `FilterChips`, `EmptyState`, `LoadingState`, `AlertMessage`, `StatusBadge`, `ProtectedRoute` (guarda de rota por perfil), `BootstrapClient` (carrega o JS do Bootstrap no cliente).
- **Admin**: `RequestCard`, `RequestListItem`, `RestaurantRow`, `RestaurantsTable`, `ChecklistPanel`, `AdminStatsGrid`.
- **Restaurante**: `ProductCard`, `ProductForm`, `OrderPreviewCard`, `OrderStatusBadge` (com seletor de próximo status), `SalesChart`, `TopDishBar`.
- **Cliente**: `RestaurantCard`, `ProductCardClient`, `ProductDetailsCard`, `CartItem`, `OrderCard`, `CategoryChip`.

## 5. Principais rotas da API implementadas

| Método | Rota | Acesso |
|---|---|---|
| POST | `/api/auth/register/cliente` | Público |
| POST | `/api/auth/register/restaurante` | Público |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/me` | Autenticado |
| GET / POST | `/api/restaurantes` | Público (GET) / Admin (POST) |
| GET / PUT / DELETE | `/api/restaurantes/:id` | Público (GET) / Dono ou Admin (PUT) / Admin (DELETE) |
| PATCH | `/api/restaurantes/:id/aprovar` \| `/rejeitar` | Admin |
| GET | `/api/restaurantes/:id/produtos` | Público |
| GET / POST | `/api/produtos` | Público (GET) / Restaurante aprovado (POST) |
| GET / PUT / DELETE | `/api/produtos/:id` | Público (GET) / Restaurante dono (PUT/DELETE) |
| GET / POST | `/api/categorias` | Público (GET) / Admin (POST) |
| PUT / DELETE | `/api/categorias/:id` | Admin |
| GET / POST | `/api/pedidos` | Autenticado (filtrado por papel) / Cliente (POST) |
| GET | `/api/pedidos/:id` | Dono, restaurante responsável ou Admin |
| PATCH | `/api/pedidos/:id/status` | Restaurante responsável ou Admin |
| GET / DELETE | `/api/clientes` \| `/api/clientes/:id` | Admin |
| PATCH | `/api/clientes/:id/bloquear` | Admin |

Especificação completa com schemas e respostas de erro em `docs/openapi.yaml` (visível em `/docs`).

## 6. Arquitetura utilizada

Monólito Next.js (App Router) com **separação lógica clara** entre frontend e backend, mesmo compartilhando o mesmo processo/deploy:

```
route.js (parse da requisição)
   → controller (autentica, valida entrada com Zod)
      → service (regra de negócio: permissões, cálculo de total, transições de status)
         → repository (única camada que fala com o Prisma Client)
            → SQLite
```

O frontend nunca acessa o Prisma diretamente: ele consome a própria API REST através da camada `src/services/*` (fetch wrapper com tratamento de erro padronizado), que é usada pelos componentes e páginas via hooks (`useAuth`, `useCart`) e Context API (`AuthContext`, `CartContext`).

## 7. Como foi feita a autenticação

- Senhas nunca são armazenadas em texto puro: usa-se **bcryptjs** (hash com 10 salt rounds) no cadastro e na verificação de login.
- No login bem-sucedido, o backend assina um **JWT** (`jsonwebtoken`, expiração de 7 dias) contendo `userId`, `papel`, `email` e `nome` (`src/lib/jwt.js`).
- O frontend guarda o token em `localStorage` (`AuthContext`) e o envia em toda chamada autenticada via header `Authorization: Bearer <token>` (`src/services/api.js`).
- Toda rota privada usa o helper `getAuthUser`/`withAuth` (`src/lib/auth.js` + `src/server/middlewares/withAuth.js`), que decodifica e valida o token, lançando erro 401 se ausente/inválido.
- Regras adicionais de login: usuário com status `BLOQUEADO` não loga (403); restaurante com status diferente de `APROVADO` (`PENDENTE`, `REJEITADO` ou `BLOQUEADO`) também não loga (403), mesmo com senha correta.

## 8. Como foi feito o controle de acesso por perfis

Em duas camadas complementares:

- **Backend**: cada `service` recebe o usuário autenticado (`authUser`, extraído do JWT) e valida explicitamente o `papel` e a posse do recurso antes de executar a ação — por exemplo, `produtoService.update` só permite a edição se o `restauranteId` do produto pertencer ao restaurante do usuário logado; `pedidoService.list` filtra automaticamente por `clienteId`/`restauranteId` conforme o papel, e o Admin vê tudo sem filtro.
- **Frontend**: o componente `ProtectedRoute` envolve cada página autenticada e recebe a lista de `roles` permitidas; ele verifica o usuário carregado no `AuthContext` e redireciona para `/login` (se não autenticado) ou para a home do perfil correto (se o papel não bater), evitando que um Cliente acesse `/admin` ou um Restaurante acesse `/cliente`, por exemplo.

## 9. Como o banco de dados foi modelado

Modelado com **Prisma + SQLite** (`prisma/schema.prisma`), com 7 entidades e relacionamentos 1:1 e 1:N:

- `User` (1:1 opcional com `Cliente` ou `Restaurante`, via `papel`: `CLIENTE` | `RESTAURANTE` | `ADMIN`, e `status`: `ATIVO` | `BLOQUEADO`)
- `Cliente` (1:N com `Pedido`)
- `Restaurante` (1:N com `Produto` e `Pedido`; `status`: `PENDENTE` | `APROVADO` | `REJEITADO` | `BLOQUEADO`, com `motivoRejeicao` opcional)
- `Categoria` (1:N com `Produto`)
- `Produto` (N:1 com `Restaurante` e `Categoria`, 1:N com `ItemPedido`)
- `Pedido` (N:1 com `Cliente` e `Restaurante`, 1:N com `ItemPedido`; `status`: `RECEBIDO` | `EM_PREPARO` | `EM_ROTA` | `ENTREGUE` | `CANCELADO`)
- `ItemPedido` (N:1 com `Pedido` e `Produto`, guarda `quantidade`, `precoUnitario` e `subtotal` — congelados no momento da compra)

O `valorTotal` do pedido e o `subtotal`/`precoUnitario` de cada item são sempre **recalculados no backend** (`pedidoService.create`) a partir do preço atual do produto, nunca confiando em valores enviados pelo frontend.

## 10. Documentação da API (OpenAPI/Swagger)

A documentação da API é feita com **OpenAPI 3.0** (especificação `docs/openapi.yaml`, também servida estaticamente em `/openapi.yaml`), coberta pela página `/docs`, que renderiza um Swagger UI carregado via CDN. A especificação documenta:

- Autenticação Bearer JWT (`securitySchemes.bearerAuth`);
- As tags **Auth**, **Restaurantes**, **Produtos**, **Categorias**, **Pedidos** e **Clientes**;
- Todas as rotas implementadas, com métodos HTTP, parâmetros, request bodies e respostas por código de status;
- Os schemas principais: `User`, `Cliente`, `Restaurante`, `Categoria`, `Produto`, `Pedido`, `ItemPedido` e `Error`.

> Observação importante: este projeto **não usa a API da OpenAI** nem qualquer funcionalidade de IA. A única integração de "IA" que chegou a existir (um assistente experimental) foi completamente removida do projeto para evitar confusão entre **OpenAPI** (documentação da API, mantida) e **OpenAI** (serviço de IA, removido). Não há chave de API de terceiros nem chamadas de rede externas na aplicação.

## 11. Instruções para rodar localmente

```bash
npm install
cp .env.example .env          # edite se quiser trocar o JWT_SECRET
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Acesse `http://localhost:3000`. Documentação da API em `http://localhost:3000/docs`. Usuários de teste (senha `123456` para todos): `admin@88food.com`, `cliente@88food.com`, `cliente2@88food.com`, `restaurante@88food.com` (aprovado), `restaurante2@88food.com` (aprovado), `pendente@88food.com` (pendente), `rejeitado@88food.com` (rejeitado).

## 12. Requisitos do trabalho final atendidos

| Requisito | Status |
|---|---|
| Aplicação Web completa (frontend + backend + banco) | ✅ |
| Autenticação real de usuários (JWT) | ✅ |
| Diferentes perfis com permissões distintas | ✅ (Cliente, Restaurante, Admin) |
| Pelo menos 3 entidades relacionadas | ✅ (7 entidades: User, Cliente, Restaurante, Categoria, Produto, Pedido, ItemPedido) |
| CRUD completo de ao menos uma entidade principal | ✅ (Produtos e Categorias) |
| API seguindo princípios REST, métodos HTTP adequados | ✅ |
| Códigos de status coerentes | ✅ (200/201/204/400/401/403/404/409/500) |
| Tratamento apropriado de erros | ✅ (`{ message, statusCode }` padronizado) |
| Backend organizado em camadas (rotas, controllers, services, persistência) | ✅ |
| Frontend com organização modular em componentes | ✅ |
| Repositório com README (descrição, tecnologias, instruções) | ✅ |
| Diferenciais: paginação, filtros avançados, documentação formal da API (Swagger/OpenAPI) | ✅ |
