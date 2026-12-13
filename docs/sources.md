# Source verification log

The owner asked for every source to be checked for credibility. This log follows the reference record in master plan section 2, "Research practice for launch".

**Method (retrieved 2026-12-13):** each URL was fetched directly from the build environment once the owner allowed the hosts. The page title and key passages were extracted and compared with the claim the plan makes. Sites that showed a bot check or refused automated access were **not** bypassed. They are marked "needs manual check", and a person should confirm them in a normal browser.

## Results

| # | Source (issuer) | Plan's claim | Result | Evidence |
|---|---|---|---|---|
| 1 | WHO Commission on Social Connection report | 2025 report; roughly 1 in 6 people globally experience loneliness | **Supported** | The plan's URL `…/item/978240112360` loads: "From loneliness to social connection: charting a path to healthier societies", dated 30 June 2025, ISBN 978-92-4-011236-0, 213 pages. The prevalence figure is on the Commission's page (who.int/groups/commission-on-social-connection): "1 in 6 people worldwide experience loneliness". The same page says it is most common among adolescents and young adults (around 1 in 5) and in low-income countries (nearly 1 in 4). *Correction: an earlier version of this log called the URL malformed. That was wrong. The 13-digit variant returns 404.* |
| 2 | U.S. Surgeon General advisory (NCBI Bookshelf) | Definitions of loneliness, isolation and connection | **Needs manual check** | The site showed a reCAPTCHA browser check. |
| 3 | OECD 2025 report | Declines in in-person meeting, uneven across groups | **Needs manual check** | Bot check ("Just a moment…"). |
| 4 | CDC MMWR 73(24) | 2022 survey differences across groups | **Needs manual check** | "Access Denied" to automated requests. |
| 5 | PubMed 41129341 | Meta-analysis pooling 280 studies | **Needs manual check** | Browser check. The title, journal and study count are **unconfirmed**. |
| 6 | PubMed 38200279 | Older-adult review, low-to-moderate certainty | **Needs manual check** | Browser check. |
| 7 | United Way 211 | Connects people with local help, including basic needs | **Partly supported** | "Get Help \| United Way 211" lists help paying bills, housing, caregiver resources, crisis help and contacting a local 211. The words "basic needs" are not on the page, but the categories match. |
| 8 | Eldercare Locator (ACL) | ACL service connecting older adults and families to local support | **Supported** | "a public service of the Administration for Community Living connecting you to services for older adults and their families". Phone 1-800-677-1116. |
| 9 | Idealist merger FAQ | Merged with VolunteerMatch in 2025; now one platform | **Supported** | "In January 2025, Idealist and VolunteerMatch merged… On September 8, 2025 we officially became one platform". |
| 10 | Meetup Terms of Service | Members must be at least 18 | **Needs manual check** | Bot check. |
| 11 | Chicago Public Library events | Example calendar with registration, eligibility and accommodation info | **Partly supported** | It is the official BiblioCommons calendar, and it shows "Registration required" and capacity notes. No accommodation or age text appeared in the default listing view. |
| 12 | W3C WCAG 2.2 | SC 2.5.8 is Level AA, 24×24 CSS px minimum with exceptions | **Supported** | "Target Size (Minimum) (Level AA)… at least 24 by 24 CSS pixels, except when:…". |
| 13 | FTC COPPA rule page | COPPA scope (under 13; actual knowledge) | **Needs manual check** | ftc.gov returned 404 to automated requests, even for its home page. The plan's URL may still be valid in a browser. |
| 14 | CDC Stacks (2007 youth-serving organization guidance) | Organization-level safeguarding controls | **Needs manual check** | "Access Denied". |
| 15 | USPTO federal trademark searching | Federal search is one part of clearance | **Supported** | The page links "Comprehensive clearance search" and warns that common-law rights can create problems "even if you have a federal registration". |
| 16 | Cloudflare Workers pricing | Free: 100,000 requests/day, 10 ms CPU per invocation; Paid from $5/month | **Supported** | "Free 100,000 per day… 10 milliseconds of CPU time per invocation"; "minimum charge of $5 USD per month". |
| 17 | Cloudflare D1 pricing | Free and paid allowances exist | **Supported** | Free: 5 million rows read per day, 100,000 rows written per day, 5 GB total storage, 10 databases. Paid: first 25 billion rows read and 50 million rows written per month included, 5 GB included, then $0.75 per GB-month. |
| 18 | GitHub Actions billing | Included minutes; private allowances depend on plan | **Supported** | Standard runners in **public** repositories "remain free". Private repositories draw from the plan's included compute usage. |
| 19 | Anthropic Claude Code user FAQ | Claude Code user FAQ | **Supported** | "Claude Code user FAQ \| Claude Help Center" on support.claude.com. |
| 20 | USPTO trademark search tool | Official search tool | **Supported** | tmsearch.uspto.gov, "Trademark search", on the USPTO's own domain. |

**Summary:** 12 supported, 2 partly supported, 0 contradicted, 7 need a manual check because the site refused automated access.

## Notes

- **Cost relevance:** items 16–18 confirm that the local prototype costs nothing. A public repository's standard GitHub Actions runners are free, so CI could be added at $0 if the repository is public. A private repository uses the plan's included minutes.
- **Item 1 wording:** if the WHO figure is ever quoted, say "1 in 6 people worldwide" and cite the Commission. Never place it beside local pilot figures (master plan section 2).
- **To finish the 7 manual checks:** open each URL in a normal browser and record the title, date and the passage that supports the claim. For PubMed (items 5 and 6), NCBI's official programmatic route is the E-utilities API (eutils.ncbi.nlm.nih.gov). Allowing that host would let the two PubMed records be checked automatically.
- The prototype's public pages show no statistics, so nothing published depends on any unverified source.
