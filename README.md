# Backend Architecture

**Programming Hero — Level 2 (Next Level) → Main Module → Mission 2: Backend Architecture**

A TypeScript backend learning project built in two stages:

1. **Core Node.js** — a server written with the built-in `http` module, with hand-written routing, controllers, services, body parsing, response helpers, environment configuration, and a JSON file database for a Product API.
2. **Express.js** — an Express 5 server with middleware, environment configuration, a PostgreSQL connection pool, automatic table creation, and a full CRUD REST API for users.

---

## Repository Map (Branch Map)

| Branch | Contents | Focus |
| --- | --- | --- |
| `main` | `README.md` only | Project overview, repository map, learning map, and tree structure |
| `express` | Contents of `Express/` at root | Express.js 5 + TypeScript + PostgreSQL users API |
| `node` | Contents of `Node/` at root | Core Node.js (`http`) + TypeScript + JSON database product API |

Each topic branch holds **only its own module** at the branch root, so the branch itself is a standalone runnable project. In the local working tree, both modules live side by side as `Express/` and `Node/`.

---

## Project Map / Learning Roadmap

```
Mission 2: Backend Architecture
│
├── 1. Core Node.js — Own Server  ──►  branch: node
│   ├── Node.js `http.createServer` + `tsx watch` + TypeScript
│   ├── Environment variables via dotenv (PORT)
│   ├── Route handler → Controller → Service → JSON database layers
│   ├── Request body parsing & centralized JSON responses
│   └── Product API: list, single lookup, create, update, delete
│
└── 2. Express.js + PostgreSQL  ──►  branch: express
    ├── Express 5 application + body-parsing middleware (json, text, urlencoded)
    ├── Environment variables via dotenv (PORT, DATABASE_URL, DATABASE_URL_POOLED)
    ├── PostgreSQL `Pool` + idempotent `users` table creation on startup
    └── Users REST API: create, list, update, delete
```

---

## Tree Structure

### Local working tree

```
Mission_2__Backend_Architecture/
├── README.md
├── Express/
│   ├── .gitignore
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── pnpm-workspace.yaml
│   ├── tsconfig.json
│   └── src/
│       ├── config/
│       │   └── index.ts
│       └── server.ts
└── Node/
    ├── .gitignore
    ├── package.json
    ├── pnpm-lock.yaml
    ├── pnpm-workspace.yaml
    ├── tsconfig.json
    └── src/
        ├── config/
        │   └── index.ts
        ├── controllers/
        │   └── product.controller.ts
        ├── database/
        │   └── db.json
        ├── routers/
        │   └── route.ts
        ├── server.ts
        ├── services/
        │   └── product.service.ts
        ├── types/
        │   └── product.ts
        └── utils/
            ├── parseBody.ts
            └── sendResponse.ts
```

### `express` branch root (contents of `Express/`)

```
express/
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
└── src/
    ├── config/
    │   └── index.ts
    └── server.ts
```

### `node` branch root (contents of `Node/`)

```
node/
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
└── src/
    ├── config/
    │   └── index.ts
    ├── controllers/
    │   └── product.controller.ts
    ├── database/
    │   └── db.json
    ├── routers/
    │   └── route.ts
    ├── server.ts
    ├── services/
    │   └── product.service.ts
    ├── types/
    │   └── product.ts
    └── utils/
        ├── parseBody.ts
        └── sendResponse.ts
```

---

## API Map

### `node` branch — Core Node.js Product API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Root route returning a JSON greeting |
| `GET` | `/products` | List all products from `src/database/db.json` |
| `GET` | `/products/:id` | Get a single product by ID |
| `POST` | `/products` | Parse the request body and create a product |
| `PUT` | `/products/:id` | Update an existing product |
| `DELETE` | `/products/:id` | Delete a product |

### `express` branch — Express + PostgreSQL Users API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Root route returning a structured JSON response |
| `POST` | `/api/v1/users` | Insert a new user and return the created row |
| `GET` | `/api/v1/users` | Retrieve all users |
| `PUT` | `/api/v1/users/:id` | Update user fields (`404` if not found) |
| `DELETE` | `/api/v1/users/:id` | Delete a user and return the deleted row (`404` if not found) |

---

## Getting Started

Both module branches use **pnpm** and **TypeScript** with `tsx watch`:

```bash
# Switch to the module you want to run
git checkout express   # or: git checkout node

pnpm install
pnpm dev
```

For the `express` branch, provide a `.env` file with `PORT` and `DATABASE_URL` (PostgreSQL). The `users` table is created automatically on startup when the database is reachable.
