# Nearkindly (local prototype)

Nearkindly is the proposed public site for the **Nobody Alone** initiative: a directory of recurring, organization-hosted activities people can join in their community. Start with [CLAUDE.md](./CLAUDE.md) and the [implementation master plan](./nobody-alone-master-plan.md).

**Status:** Phase 0, first vertical slice. Local only. All data is synthetic. Nothing is deployed, and no account, domain or paid service is configured.

## What the slice includes

- Area selection on the home page and finder, with no address, GPS or age questions
- Directory results: filters, deterministic order, 12 per page
- A program detail page with first-visit details, access facts, schedule and review date
- An official handoff to a reserved example destination (`*.example.org`), or a phone or drop-in instruction
- One shared publication rule that hides expired, suspended, unapproved, unverified-host, ended and disabled-area listings everywhere
- A teen view limited to listings with a host-confirmed youth safeguards check
- Server-rendered HTML only. Production pages ship **no JavaScript**.

## Run it locally

Requirements: Node.js 22.23.4 or newer, and npm. No credentials are needed.

```bash
npm ci
```

```bash
npm run db:reset:local
```

```bash
npm run dev
```

Then open http://localhost:4321. `db:reset:local` deletes the local database, applies `migrations/`, and loads fresh synthetic fixtures with dates relative to today. Run it again any time.

When `astro dev` runs inside an AI agent session, it starts in the background. Stop it with `npx astro dev stop`.

## Checks

| Command | What it runs |
|---|---|
| `npm test` | Unit tests: the shared rule, youth rule, filters, ordering, pagination, handoff safety (node:sqlite, same SQL) |
| `npm run test:e2e` | Browser tests with JavaScript **disabled**, against a production build on a fresh local DB, at desktop and 360px widths |
| `npm run check` | `astro check` type checking |
| `npm run build` | Production build into `.cloudflare/output` (local preview only) |

## Layout

| Path | Role |
|---|---|
| `src/lib/directory/public-rule.ts` | **The** shared public eligibility rule. Every public read uses it. |
| `src/lib/directory/queries.ts` | Area, search and detail queries |
| `src/lib/directory/filters.ts` | Controlled filter tokens and canonical URLs |
| `src/lib/directory/projection.ts` | The purpose-built public view of a listing, and handoff safety |
| `src/pages` | Home, finder, program detail, about, 404 |
| `migrations/` | Ordered D1/SQLite schema |
| `fixtures/demo.ts` | Synthetic fixtures and their expected visibility (ground truth for tests) |
| `scripts/db-local.ts` | Local-only migrate, seed and reset (refuses remote) |
| `docs/` | Decisions, acceptance traceability, source verification log |

## Data rules

- Everything in `fixtures/` is fictional. Web links use reserved example domains (RFC 2606). Phone numbers use the 555-0100 to 555-0199 range set aside for fiction. Every row is stamped `is_demo = 1`.
- Real submissions, verification evidence and secrets never go in this repository.
