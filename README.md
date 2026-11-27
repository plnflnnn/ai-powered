# AI-Powered Web App

A full-stack TypeScript app with two AI features: a customer-support chatbot
for a fictional theme park, and AI summaries of product reviews.

## Features

### WonderWorld support chatbot

A chat assistant for the fictional theme park WonderWorld.

- Answers questions about rides, tickets and opening hours from a park
  knowledge base ([WonderWorld.md](packages/server/llm/prompts/WonderWorld.md))
  that is injected into the system prompt.
- Stays on topic: it only answers questions about the park and doesn't make
  up information.
- Remembers the conversation using the OpenAI Responses API
  (`previous_response_id`).

![Chatbot demo](docs/ai-powered-chat.gif)

### Review summaries

A product page that lists customer reviews, with a **Summarize** button.

- Summaries run on **tinyllama**, a small open-source model served locally by
  [Ollama](https://ollama.com). It's free and no data leaves your machine.
- Summaries are cached in the database for 7 days, so the model only runs
  again once a summary has expired.
- Loading skeletons while reviews load, and error states when a request fails.

![Review summary demo](docs/ai-powered-summarize.gif)

## Tech stack

| Layer    | Tools                                                                 |
| -------- | --------------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query |
| Backend  | Bun, Express 5, Zod                                                   |
| Database | PostgreSQL, Prisma 7                                                  |
| AI       | OpenAI API (chat), Ollama + tinyllama (summaries)                     |
| Tooling  | Bun workspaces, Prettier, Husky, lint-staged                          |

## Architecture

A Bun monorepo with two packages:

```
packages/
├── client/   React app (Vite dev server, proxies /api to the server)
└── server/   Express API
    ├── controllers/    HTTP layer: validates requests, returns responses
    ├── services/       Business logic (e.g. reuse a cached summary)
    ├── repositories/   Data access with Prisma
    ├── llm/            One client wrapping all AI providers, plus prompts
    └── prisma/         Schema and migrations
```

All AI calls go through [llm/client.ts](packages/server/llm/client.ts), so the
rest of the app doesn't depend on a specific provider. Switching a feature to
another model only means changing that one file.

## API

| Method | Endpoint                               | Description                            |
| ------ | -------------------------------------- | -------------------------------------- |
| POST   | `/api/chat`                            | Send a message to the chatbot          |
| GET    | `/api/products/:id/reviews`            | Get a product's reviews and cached summary |
| POST   | `/api/products/:id/reviews/summarize`  | Generate (or return cached) summary    |

## Running locally

### Prerequisites

- [Bun](https://bun.com) 1.4+
- [PostgreSQL](https://www.postgresql.org)
- [Ollama](https://ollama.com)
- An [OpenAI API key](https://platform.openai.com/api-keys)

### Setup

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create `packages/server/.env` from the example and fill in your values:

   ```bash
   cp packages/server/.env.example packages/server/.env
   ```

   ```env
   OPENAI_API_KEY="sk-..."
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/review_summarizer"
   ```

3. Create the database tables and generate the Prisma client:

   ```bash
   cd packages/server
   bunx prisma migrate deploy
   bunx prisma generate
   ```

4. Add some products and reviews. You can do this in Prisma Studio, which
   opens a database editor in your browser:

   ```bash
   bunx prisma studio
   ```

5. Download the summary model. Ollama must be running (the menu-bar app, or
   `ollama serve`):

   ```bash
   ollama pull tinyllama
   ```

6. From the project root, start the client and server together:

   ```bash
   bun run dev
   ```

### Usage

- Chatbot: http://localhost:5173
- Reviews for a product: http://localhost:5173/products/1/reviews

The API runs on http://localhost:4000.
