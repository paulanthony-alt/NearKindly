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

## Persona script results (automated run, 2026-12-13)

Run with `npm run test:e2e` (`tests/e2e/personas.spec.ts`), Chromium, against the production build on synthetic data. These automate observable behavior only. They do not replace sessions with real people or real assistive technology (section 11).

| Script | Result | Notes |
|---|---|---|
| T01 Maya | **Pass** | 360px. The art + teens + free filters return 1 result. The adult-only and unknown-age clubs are absent. Host, ages, supervision, permission and handoff are all readable. No horizontal scroll. |
| T02 Jordan | **Partial pass** | Back restores filter state. No age or birth-date input anywhere. **Blocked:** the volunteer view does not exist yet. |
| T03 Evelyn | **Partial pass** | Morning filter, then phone registration ("Call…" plus the number as text), meeting point and bad-weather fallback. Works at 200% text on a tablet width and in print. An expired listing shows a neutral page with a route back. **Gap:** no equivalent alternative is suggested. |
| T04 Samira | **Partial pass** | Companion policy found, an unknown restroom is labeled honestly, and the print view keeps the phone and review date with no forms and no email addresses. Two-tab comparison works. **Gap:** no transport fields to separate a confirmed bus stop from an unverified note. |
| T05 Luis | **Partial pass** | At about 400 kbit/s with 400ms latency and scripts off, results plus detail transfer under the 150 KB budget and load in under 5 seconds. The group language shows "English, Spanish". **Gap:** no language filter, and no separate sign-up language field. |
| T06 Devin | **Partial pass (proxy)** | Landmarks present, keyboard-only filtering, result count and applied filters announced in headings and lists, handoff reachable by Tab. **Blocked:** error-summary form (no forms yet). **Manual:** NVDA and VoiceOver sessions not done. |
| T07 Nia | **Pass** | Evening + step-free + restroom shows only affirmative matches. Relaxing one filter keeps the others. "No" and "Not confirmed" are labeled distinctly. Legible under forced colors at 200% text. |
| T08 Pat & Claire | **Blocked** | Needs submission, review queue and approvals. |
| T09 Operator incident | **Blocked** | Needs report form, operator access control and a restore drill. |
| T10 Reporting owner | **Blocked** | Needs impact reporting. |
| axe-core WCAG 2.2 AA scan | **Pass** | 0 violations on 7 routes: home, finder states, two details, unavailable page, about. Automated scans catch only part of WCAG. |

## Persona scripts touched

- **T01 Maya:** automated at a 360px width. The teen plus free filter shows only the library teen session. The adult-only and unknown-age fixtures stay absent.
- **T02 Jordan:** the Back button restores filter state, with no account and no age entry. The volunteer view is not built yet.
- **T05 Luis:** the full route works with scripts disabled. The language filter and the sign-up-language distinction are not built yet.
