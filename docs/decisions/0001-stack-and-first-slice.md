# 0001: Stack spike and first-slice decisions

Date: 2026-12-13 · Status: accepted for the local prototype

## Context

The master plan (section 7) proposes Astro, TypeScript, the Astro Cloudflare adapter and D1, and asks for a local integration spike before pinning the stack. The current releases at build time were Astro 7.5.1, @astrojs/cloudflare 15.0.0 and Wrangler 4.173.1.

## Decisions

1. **Stack confirmed locally.** Astro 7 with @astrojs/cloudflare 15 renders server pages against a local D1 database in workerd. Pinned in `package-lock.json`.
2. **Two config files for one local database.** @astrojs/cloudflare 15 reads only `cloudflare.config.ts` and refuses to start if `wrangler.jsonc` sits at the root. The Wrangler CLI still needs a Wrangler file to apply migrations. So `config/wrangler.local.jsonc` exists only for local migrations. Both files name the same placeholder database ID, so they share `.cloudflare/state`. Revisit when Wrangler reads `cloudflare.config.ts`.
3. **Sessions and the images binding are disabled.** The adapter would otherwise add Cloudflare KV session and Images bindings, which could be auto-provisioned on a future deploy. The plan has no visitor sessions, and the owner has said no spending.
4. **D1-shaped interface for portability and tests.** App code depends on a narrow `SqlDatabase` interface (`src/lib/db/types.ts`). Unit tests run the same migrations and queries on Node's built-in `node:sqlite`. This keeps the section 7 fallback, another SQLite host, cheap.
5. **Hidden and unknown listings both return 404 with the same neutral page.** The plan allows 410 for known withdrawn URLs. Using 404 for both avoids revealing that a hidden listing exists. Revisit if slug redirects to replacements are added.
6. **Read-time expiry.** Expiry is part of the shared rule (`review_due_at > now`), so no background job is needed (section 6, step 6).
7. **Teen view is stricter than "youth eligible."** It also requires `approval_kind = 'host_confirmed'`, a supervision statement and a stated minimum age. Public-source-only approvals never reach teen results (section 6, step 4: youth listings require direct host confirmation).
8. **No outbound redirect endpoint.** Handoff links point straight to the stored HTTPS URL of the active approved revision, with `rel="noreferrer"`, in the same tab. Non-HTTPS URLs, and URLs carrying credentials, are never rendered (they fall back to the phone number).
9. **No CI workflow yet.** GitHub Actions on a private repository uses metered minutes. The owner asked for no spending, so CI is deferred until the owner decides on the repository's visibility and plan.
10. **Tool telemetry off.** npm scripts set `ASTRO_TELEMETRY_DISABLED` and `WRANGLER_SEND_METRICS=false`.

11. **Volunteer view reuses the directory engine** (`DirectoryPage.astro`, `ListingDetail.astro`, `searchListings` with `kind`). The shared rule adds the volunteer policy (VOL-01): an allowed role setting, a supervision statement, and a host-owned application. Disallowed role types (private-home visits, rides, money handling, unsupervised one-to-one) have no stored value at all.
12. **Website handoffs need a verified destination** (`destination_verified`) for every listing kind, not only volunteer roles.
13. **Alternatives on the unavailable page** (T03) are drawn from the hidden listing's area and categories, never its content. Alternatives to a youth listing are youth-reviewed only. Trade-off: an unknown slug shows no alternatives, so a careful visitor could infer that a hidden slug once existed. This is accepted because the page still shows none of the listing's details. Revisit if that inference matters for a specific suspension.
14. **Status codes are set in pages, not components.** Astro ignores `Astro.response.status` set inside a child component. Loaders in `src/lib/directory/load.ts` return the status, and each page applies it. A browser test caught this: hidden listings briefly returned 200.

## Known issues

- `npm audit` reports 5 moderate advisories in `css-what` (via `svgo`, a build-time SVG optimizer that Astro depends on). The slice processes no untrusted SVG. The suggested fix downgrades Astro to 5.x, so it was not applied. Recheck on the next Astro update.
- In this sandbox, the local runtime tries to reach `workers.cloudflare.com` to fetch a `Request.cf` sample and falls back to a placeholder when it can't. This has no effect on behavior.
