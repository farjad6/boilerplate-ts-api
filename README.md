# boilerplate-be

A minimal TypeScript backend boilerplate using Hono, Zod, Drizzle (ORM), Scalar docs and Vitest.

This repository is intended as a starting point for future projects. It includes:

- Hono for lightweight routing and middleware
- hono-openapi + @scalar/hono-api-reference for OpenAPI generation and API docs UI
- Zod for environment and validation
- Drizzle ORM + drizzle-kit scaffolding for migrations
- postgres `postgres` client for runtime access
- Commander for a small CLI
- Winston for logging
- Vitest for tests

## Quickstart

1. Copy `.env.example` to `.env` and update values.

2. Install dependencies:

```bash
npm install
```

3. Run the dev server (uses `tsx`):

```bash
npm run dev
```

Server will listen on the `PORT` from `.env` (default 3000). OpenAPI is available at `/openapi` and Scalar docs at `/docs`.

## Database / Migrations

This project includes a `docker-compose.yml` with a Postgres service. Start it with:

```bash
docker compose up -d
```

To generate migrations from Drizzle schema files (requires `drizzle-kit`):

```bash
npm run db:generate
```

This will run `npx drizzle-kit generate` (the project includes `drizzle-kit` as a devDependency to ensure consistent usage).

To run migrations using the TypeScript runner:

```bash
npm run db:migrate
```

This runs `tsx src/db/migrate.ts` which uses `drizzle-orm`'s migrator with the runtime Postgres client.

## CLI

A small CLI is available at `src/cli.ts`. Try running:

```bash
npx tsx src/cli.ts hello
```

Or build/run the compiled JS after `npm run build`.

## Tests

The project is using vitest for the testing

```bash

# run all the tests with:
npm run test

# run just the file (watch)
npm run test -- src/test/example.test.ts

# run just the file once (non-watch)
npm run test -- --run src/test/example.test.ts

# run tests whose name matches "Connectivity" (watch)
npm run test -- -t "sanity"

# run a single named test once in a specific file
npm run test -- --run -t "sanity" src/test/example.test.ts

```

## Notes & Suggestions

- `drizzle.config.ts` currently uses a loose `any` typing to avoid mismatches across drizzle-kit versions; if you pick a lock-step drizzle-kit version we can change this to a strongly-typed config.
- Consider adding a GitHub Actions workflow for running tests and type-checks on PRs.
- Add a basic schema under `src/db/schema` so `drizzle-kit generate` produces SQL and migrations out-of-the-box.
- Consider adding a small health-check that verifies DB connectivity on `/status`.

## Author

Farjad
