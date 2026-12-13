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
| VOL-01 | Covered (automated) | Unit: disallowed role type, unverified destination and missing supervision fixtures cannot publish. Disallowed settings cannot be stored. Detail exposes host, ages, supervision, training, screening and the official application. E2E: hidden roles 404 and are absent from every area. |
| SUB-01, OPS-01, IMP-01, EDIT-01, REL-01 | Not started | Later increments (submission, review queue, impact, editorial, release). |

## Persona script results (automated run, 2026-12-13)

Run with `npm run test:e2e` (`tests/e2e/personas.spec.ts`), Chromium, against the production build on synthetic data. These automate observable behavior only. They do not replace sessions with real people or real assistive technology (section 11).

| Script | Result | Notes |
|---|---|---|
| T01 Maya | **Pass** | 360px. The art + teens + free filters return 1 result. The adult-only and unknown-age clubs are absent. Host, ages, supervision, permission and handoff are all readable. No horizontal scroll. |
| T02 Jordan | **Pass** | Volunteer, then Weekends + Teens, gives 1 result (Park Cleanup Crew). The adult-only, unknown-age and policy-failing roles are absent. Supervision, training, screening and the official application are all readable. Back restores filters. No age input. |
| T03 Evelyn | **Pass** | Morning filter, then phone registration, meeting point and bad-weather fallback, at 200% text and in print. An expired listing (404) suggests similar current activities in the same area, same category first. |
| T04 Samira | **Pass** | Companion policy, honest unknown restroom, clean print, two-tab comparison. A host-confirmed bus stop is labeled "(Confirmed by the host.)", and an unverified note is labeled "Not confirmed by the host:". |
| T05 Luis | **Pass** | Under the 150 KB budget and under 5 seconds at about 400 kbit/s with scripts off. The Spanish filter matches the activity's language (not sign-up help). The detail shows the activity language and "Sign-up help available in" separately. |
| T06 Devin | **Partial pass (proxy)** | Landmarks, keyboard-only filtering, result count and applied filters, handoff reachable by Tab. He can confirm by keyboard that the library volunteer role offers remote orientation. **Blocked:** error-summary form (no forms yet). **Manual:** NVDA and VoiceOver sessions not done. |
| T07 Nia | **Pass** | Evening + step-free + restroom shows only affirmative matches. Relaxing one filter keeps the others. "No" and "Not confirmed" are labeled distinctly. Legible under forced colors at 200% text. |
| T08 Pat & Claire | **Blocked** | Needs submission, review queue and approvals. |
| T09 Operator incident | **Blocked** | Needs report form, operator access control and a restore drill. |
| T10 Reporting owner | **Blocked** | Needs impact reporting. |
| axe-core WCAG 2.2 AA scan | **Pass** | 0 violations on 9 routes: home, finder states, volunteer results and detail, two program details, unavailable page, about. Automated scans catch only part of WCAG. |

## Persona scripts touched

- **T01 Maya:** automated at a 360px width. The teen plus free filter shows only the library teen session. The adult-only and unknown-age fixtures stay absent.
- **T02 Jordan:** the Back button restores filter state, with no account and no age entry. The volunteer view is not built yet.
- **T05 Luis:** the full route works with scripts disabled. The language filter and the sign-up-language distinction are not built yet.
