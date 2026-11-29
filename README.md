# Admin Hotels

Painel administrativo em React e TypeScript para cadastrar, editar e excluir hotéis e quartos. Consome a API do [backend-hotels-api](https://github.com/joaoalexandre2/backend-hotels-api).

## Problema que resolve

A equipe que cadastra hotéis e quartos precisa de uma interface para manter esses dados sem usar chamadas HTTP manuais. O painel cobre esse CRUD.

## Estado das funcionalidades

| Funcionalidade | Status |
|---|---|
| Login e rotas protegidas | Implementado no painel. Depende da sessão do backend, que está concluída no `main` do backend-hotels-api. |
| Listagem de hotéis | Implementado |
| Cadastro, edição e exclusão de hotéis | Implementado |
| Listagem de quartos por hotel | Implementado |
| Cadastro e edição de quartos | Implementado |
| Validação de quarto antes do envio | Implementado. Espelha as regras do backend. |
| Dashboard | Parcial. É uma tela estática, sem números nem dados da API. |
| Upload de imagens de hotéis e quartos | Planejado. A API tem o endpoint, mas o painel não envia arquivos. |
| Busca de hotéis | Planejado. Existe um arquivo `src/hooks/searchHotel.ts`, mas nenhuma tela o usa. |
| Filtro de quartos por tipo ou disponibilidade | Planejado |

## Tecnologias

- React 19 e TypeScript
- Vite
- React Router, para as rotas
- TanStack React Query, para o estado vindo da API
- Axios, para as chamadas HTTP
- Tailwind CSS 4 e CSS próprio por tela
- ESLint, para o lint
- Vitest, React Testing Library e jsdom, para os testes

## Arquitetura

```mermaid
flowchart LR
    U([Administrador]) --> P[React + React Query]
    P -- "Axios, com cookie de sessão" --> A[API Spring Boot]
    A --> D[(PostgreSQL)]
```

- **`src/api`:** duas instâncias do Axios. `api` aponta para `/api/v1` (hotéis e quartos). `authApi` aponta para `/auth` (login, usuário atual e logout). Ambas enviam cookies e o cabeçalho `X-Requested-With`, exigido pela API.
- **`src/hooks`:** consultas e mutações com React Query. Cada entidade tem o seu hook, por exemplo `useHotels` e `useRooms`.
- **`src/routes`:** `ProtectedRoute` só libera as telas do painel quando a sessão é confirmada por `GET /auth/me`.
- **`src/pages`:** uma tela por caso de uso. Os formulários de hotel e quarto usam o mesmo componente para criar e editar, conforme a rota tenha `id` ou não.
- **`src/types`:** tipos de `Hotel` e `Room`, com os campos que o painel usa.

## Estrutura de pastas

```
src/
├── api/          # clientes Axios (api e authApi)
├── components/   # RoomCard, HotelCard e Sidebar
├── hooks/        # React Query: hotéis, quartos e sessão
├── layouts/      # AdminLayout
├── pages/        # Login, Dashboard, Hotels, Rooms e formulários
├── routes/       # ProtectedRoute
├── style/        # CSS por tela
└── types/        # tipos de hotel e quarto
```

## Requisitos

- Node.js 22, como no CI
- O backend-hotels-api rodando, ou acesso à API publicada

## Instalação e execução

```bash
git clone https://github.com/joaoalexandre2/admin-hotes.git
cd admin-hotes
npm ci
npm run dev
```

## Configuração de ambiente

Crie um arquivo `.env` na raiz, se quiser apontar para outra API. O modelo está em [`.env.example`](.env.example).

| Variável | Obrigatória | Padrão | Uso |
|---|---|---|---|
| `VITE_API_URL` | não | API publicada no Render | Origem da API, sem `/api/v1`. Em desenvolvimento local: `http://localhost:8080` |

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção |
| `npm run preview` | Pré-visualiza o build |
| `npm run lint` | Roda o ESLint |
| `npm test` | Roda os testes com Vitest |

## Testes

- **Hooks:** `useRooms` (endpoint por hotel e ausência de `hotelId`) e `useHotels` (campo `content` da paginação).
- **Páginas:** `Hotels` (carregamento, erro e lista), `Rooms` (carregamento, erro, vazio, lista e navegação), `HotelsForm` (validação e edição) e `RoomsForm` (validação e edição).
- O CI roda lint, testes, build e a checagem de vulnerabilidades (`npm audit --omit=dev --audit-level=high`) a cada push na `main` e em pull requests.

## Endpoints consumidos

| Método | Caminho | Uso no painel |
|---|---|---|
| `POST` | `/auth/login` | Login |
| `GET` | `/auth/me` | Confirma a sessão |
| `POST` | `/auth/logout` | Sair |
| `GET` | `/api/v1/hotels` | Lista de hotéis |
| `GET` | `/api/v1/hotels/{id}` | Dados de um hotel na edição |
| `POST` | `/api/v1/hotels` | Cria hotel |
| `PUT` | `/api/v1/hotels/{id}` | Atualiza hotel |
| `DELETE` | `/api/v1/hotels/{id}` | Exclui hotel |
| `GET` | `/api/v1/rooms/hotel/{hotelId}` | Quartos de um hotel |
| `GET` | `/api/v1/rooms/{id}` | Dados de um quarto na edição |
| `POST` | `/api/v1/rooms` | Cria quarto |
| `PUT` | `/api/v1/rooms/{id}` | Atualiza quarto |

## Limitações conhecidas

- O painel não envia imagens. Os campos de imagem aceitam apenas URL.
- A API não tem papéis. Qualquer usuário autenticado pode criar, editar e excluir hotéis e quartos.
- Não há tratamento específico para cada erro da API. Os formulários mostram uma mensagem genérica.
- O `useRooms` tem um ramo sem `hotelId` que foi removido; a consulta só roda com `hotelId`.

## Backend

A API está em [joaoalexandre2/backend-hotels-api](https://github.com/joaoalexandre2/backend-hotels-api).
