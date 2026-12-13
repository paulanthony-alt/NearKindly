# Acceptance traceability (master plan section 11)

Status as of the first vertical slice. "Automated" means it is covered by `npm test` or `npm run test:e2e`.

| ID | Status | Coverage |
|---|---|---|
| DIR-01 | Partly covered (automated) | `tests/unit/public-rule.test.ts`: filters and ordering. Covers same-URL determinism, stable pagination with no repeats across 3 pages, AND/OR semantics and strict access matching. Accessible pagination names exist (`Pagination.astro`). A browser test of multi-page navigation is still pending. |
| DIR-02 | Covered for directory and detail (automated) | Unit: every hidden fixture (expired, suspended, unapproved, no revision, unverified host, suspended host, ended, cancelled-only, disabled area) is absent from results and detail. Read-time expiry, immediate suspension and host suspension are covered too. E2E: absent from every area and the teen view, with a neutral 404 that carries no prior contact data. **Sitemap and public data endpoints do not exist yet.** When added, they must use `publicListingRule`. |
| DIR-03 | Partly covered (automated) | E2E: an unsupported area is distinct from an empty filter result, both with recovery links, and stale tokens are explained. The DB-outage page exists (503 plus fallbacks) but has **no automated test yet**. |
| YTH-01 | Covered (automated) | Unit: the teen view omits adult-only, unknown-age, incomplete-safeguard and public-source-only fixtures. E2E: supervision and permission appear before the handoff link. |
| ACC-01 | Started | E2E smoke tests at 360px and desktop: skip link first, no horizontal overflow, labeled controls, a single h1. **Manual screen reader, zoom, forced-colors and contrast checks are not done yet.** |
| PRIV-01 | Started | No cookies, sessions or analytics. The dev and preview access logs record paths without query strings (observed manually). Release-owner log review is not done yet. |
| SUB-01, OPS-01, VOL-01, IMP-01, EDIT-01, REL-01 | Not started | Later increments (submission, review queue, volunteer view, impact, editorial, release). |

## Persona scripts touched

- **T01 Maya:** automated at a 360px width. The teen plus free filter shows only the library teen session. The adult-only and unknown-age fixtures stay absent.
- **T02 Jordan:** the Back button restores filter state, with no account and no age entry. The volunteer view is not built yet.
- **T05 Luis:** the full route works with scripts disabled. The language filter and the sign-up-language distinction are not built yet.
