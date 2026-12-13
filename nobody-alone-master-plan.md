# Nearkindly
Public website plan for the Nobody Alone initiative
## Implementation master plan for Claude Code

**Planning baseline · December 13, 2026 · U.S. pilot assumption**  
**Deliverable:** product specification, operating plan, and implementation handoff

## Contents

1. Executive summary and decision record
2. Research and service landscape
3. Audiences, fictional personas, and journeys
4. Information architecture and page specifications
5. Visual system, responsiveness, and accessibility
6. Functional workflows and operating policy
7. Architecture, data contracts, and GitHub
8. Hosting, integration, and cost envelope
9. Local pilot, campaigns, and The Connection Project
10. Measurement and impact dashboard
11. Roadmap, acceptance, testing, and release gates
12. Claude Code execution brief and source bibliography

## 1. Executive summary and decision record

Nobody Alone helps people find a realistic way to spend time with others in their community. A visitor selects a general area, sees opportunities run by established organizations, checks practical details, and follows an official link or calls the host. Libraries, recreation departments, aging agencies, schools, and community organizations can offer recurring ways to participate. The Connection Project gives participating hosts a format for creating new opportunities where the directory reveals a gap. The initiative is separate from Tidelight in its identity, service purpose, governance, repository, and data.

**Mission.** Reduce barriers to recurring real-world social connection by making welcoming, host-led activities easier to find, join, and sustain. Put practical questions first. Can I afford it? Can I get there? Can I come alone? Who greets newcomers? Can I attend at my age? What should I expect when I arrive? A directory result earns its place by helping answer those questions and providing a next step a visitor can take.

**First usable release.** One U.S. pilot area, a curated baseline of recurring activities and volunteer roles, accessible public browsing, standardized detail pages, an organization submission queue, a correction and safety reporting path, and a small resource library. Give operators a private way to verify, renew, suspend, and remove listings. Publish the pilot boundary and freshness standard from day one. The public dashboard can open with an explanation of measurement and collection status. Real figures appear only when the underlying records support publication.

**Theory of change.** A discoverable, up-to-date listing reduces the effort and uncertainty involved in choosing an activity. A first-visit explanation and a dependable host make arrival more manageable. A predictable schedule gives the visitor another chance to participate. Over time, repeat participation may contribute to stronger relationships or belonging. Each link is a hypothesis. Test information quality and referral usability early, measure host-reported participation when feasible, and avoid making causal claims based on volunteer reports or website clicks.

| Decision status | Treatment in this plan |
|---|---|
| Confirmed by the brief | Separate initiative from Tidelight, real-world connection, verified program finder, volunteer referral directory, organization submission and verification, resources, campaigns, The Connection Project, transparent impact measurement |
| Confirmed safeguards | Age-appropriate design, no anonymous stranger matching or private messaging, minimal personal information, no deployment or organization contact under the current request |
| Proposed defaults | One U.S. county or small city, a manual verification operator, a list-first site, no visitor accounts, 90-day adult review interval and 60-day youth review interval, Astro and Cloudflare, forest/cream/sage/clay design |
| Requires an owner decision before public operation | Jurisdiction, accountable operator and backup, final name and domain, host onboarding, operator contact and service hours, budget, legal and privacy review, partner permission and data agreements |

Use Nobody Alone as the working initiative name and Nearkindly as the proposed public site name. Avoid claiming charitable registration, tax deductibility, official endorsements, or relationships that have yet to be established. Assess both Nobody Alone and The Connection Project before public launch. Search registry and internet uses, related services, state databases where relevant, and domains. Domain availability is a separate check. The federal database is one part of clearance. [USPTO trademark searching](https://www.uspto.gov/trademarks/search/federal-trademark-searching)

### Site name screening

**Proposed public name: Nearkindly.** Use the descriptive line “Find activities you can join in your community.” Keep the name in site configuration for the local prototype, with public adoption subject to owner approval.

| Check | Result on December 13, 2026 |
|---|---|
| Indexed web use | Exact searches for Nearkindly, Near Kindly, and the candidate domains showed no relevant existing service under the name. |
| U.S. federal trademark records | The direct USPTO wordmark search for Nearkindly and the field-tag query `CM:"nearkindly" OR CM:"near kindly" OR CM:"nearkindley"` both returned no results. |
| Domain registration | Namecheap offered registration for nearkindly.com and nearkindly.org. The .com is the proposed primary domain. |

This screening has a limited search scope. Domain availability can change. Fuller clearance includes similar marks, state and common-law uses, and the final jurisdiction.

[USPTO trademark search](https://tmsearch.uspto.gov/) · [USPTO clearance guidance](https://www.uspto.gov/trademarks/search/federal-trademark-searching) · [Namecheap results](https://www.namecheap.com/domains/registration/results/?domain=nearkindly.com)

**Operating premise.** A solo developer can build the software. A live pilot also needs an accountable adult operator, coverage for time-sensitive concerns, and hosts capable of delivering what they list. One person may hold multiple roles where appropriate, but there must be a backup for urgent listing removal. If that coverage is absent, keep the work in local demo mode or disable intake and any youth listings. Maintain an explicit public operating schedule and assign backups before any approved outreach.

## 2. Research and service landscape

### What the evidence supports

Loneliness describes a subjective experience of insufficient desired connection. Social isolation describes an objective lack of contact or relationships. Social connection is broader and includes the structure, functions, and quality of relationships. Someone can live alone and feel connected or see people daily and feel lonely. Use those distinctions in editorial resources and staff training. In the finder, make interests, format, timing, and access the vocabulary. A person should be able to use the site without identifying as lonely. [U.S. Surgeon General advisory](https://www.ncbi.nlm.nih.gov/books/NBK595227/)

The WHO Commission on Social Connection reported in 2025 that roughly one in six people globally experiences loneliness. This is global context with a specific evidence base. It should never be pasted beside a local county count as if it measured the pilot area. The OECD's 2025 report describes declines in in-person meeting frequency and uneven experiences across groups. Those findings support testing different pathways and hours instead of designing around a single type of visitor. [WHO commission report](https://www.who.int/publications/i/item/978240112360) · [OECD comparative report](https://www.oecd.org/content/oecd/en/publications/2025/10/social-connections-and-loneliness-in-oecd-countries_d6404192.html)

A CDC analysis of 2022 U.S. survey data in participating jurisdictions documents differences in reported loneliness and lack of social and emotional support across groups. Treat those data as context for recruiting a diverse test group and identifying structural barriers. Survey samples, wording, periods, and geographies differ. Never combine the CDC and WHO estimates as a trend series. Pilot partners are better placed to identify barriers such as bus frequency, language, cost, disability access, and restrictive scheduling in their particular communities. [CDC MMWR analysis](https://www.cdc.gov/mmwr/volumes/73/wr/mm7324a1.htm)

A recent systematic review pooled 280 studies of interventions and found favorable average short-term effects across multiple approaches with varied designs. A review focused on community-living older adults reported low-to-moderate certainty for some approaches, including group-based interventions. Neither evidence base establishes an effect for a website alone. For Nobody Alone, the strongest near-term evidence will be whether listings were current, people could identify an appropriate next step, and hosts actually received visitors who said the directory helped them find a session. [Meta-analysis across the lifespan](https://pubmed.ncbi.nlm.nih.gov/41129341/) · [Community-living older adult review](https://pubmed.ncbi.nlm.nih.gov/38200279/)

### Existing services and product implications

| Service | Verified scope or published policy | Implication for Nobody Alone |
|---|---|---|
| 211 | Connects callers and web visitors with local assistance, including basic needs | Add a regional fallback and phone path. Directory coverage and data reuse must be confirmed with the local operator. |
| Eldercare Locator | U.S. Administration for Community Living service connecting older adults and families to local support | Link to it from older-adult and caregiver resources. Preserve the route to a human when a visitor cannot use web registration. |
| Idealist | Idealist and VolunteerMatch merged in 2025 and now operate as one platform per their merger FAQ | Refer visitors to existing broader supply where appropriate. Keep the local volunteer view focused on roles with an official application and clear responsibilities. |
| Meetup | Hosts group activity discovery and requires members to be at least 18 under its current terms | Treat public group search as an adult resource when useful. Never send a teen through an age-ineligible account flow. |
| Library and parks calendars | Institutional schedules often carry the most actionable start time, venue, and registration information | Use individual local calendars as primary evidence and handoff destinations. Verify each host and listing. |

[211 Get Help](https://211.org/get-help-0) · [ACL Eldercare Locator](https://eldercare.acl.gov/home) · [Idealist merger FAQ](https://www.idealist.org/en/about/merger-faq) · [Meetup terms](https://help.meetup.com/hc/en-us/articles/360027447252-Terms-of-Service) · [Chicago Public Library events example](https://chipublib.bibliocommons.com/v2/events)

The pilot's differentiation is service quality in a small area. It brings several host calendars together, verifies provenance and timing, makes first-visit details visible, marks unknown access features honestly, and makes corrections actionable. The first market test is a small audit after a geography is selected. Find 20 candidate activities from official calendars, identify whether local 211 or another directory already covers them, and compare the availability of cost, eligibility, recurrence, accommodation, and contact details. Record dates and source links in a private research sheet. If local coverage is already excellent, prioritize missing details and new host-run sessions over rebuilding extensive listings.

### Research practice for launch

Keep a reference record with a title, issuer, publication or revision date when available, retrieval date, exact URL, supported claim, limitations, and next review. Treat evidence summaries, service listings, provider pricing, and local compliance as different source types. Recheck platform policies and operational costs at procurement. Reconfirm every listing on its own schedule. Treat an external article as a source for a resource page only when the page owner can explain why the source supports the claim, and revise the claim if the source changes. Use short paraphrases with attribution and review translated descriptions with local speakers where feasible.

## 3. Audiences, fictional personas, and journeys

Design around four recurring jobs. A resident wants to choose a plausible activity. A helper wants to share an option without enrolling someone else. A volunteer wants to understand a role and follow an official application. A host or operator wants to publish reliable information and correct it when conditions change. All nine personas below are invented for testing. The names, contexts, assistive tools, and situations should seed recruitment criteria and test coverage. Usability research should test the scenarios with people who have relevant lived experience when recruitment and safeguarding are authorized.

**Maya, 15, teen looking for an activity.** Maya uses a shared family phone after school and wants to draw or make things with peers. She prefers a free activity and needs to know whether a caregiver must stay. She selects an explicitly youth-eligible view, opens a library-run teen session, reads the age and supervision details, and shows the official listing to a trusted adult. If an option has uncertain eligibility, it remains absent from her results. Her task succeeds when she can explain who runs the session, how to join, and what registration or adult permission the host requires.

**Jordan, 17, teen interested in volunteering.** Jordan needs a weekend role with a group setting and sometimes uses text-to-speech. The youth volunteer browse view shows a city-led park cleanup with explicit teen requirements, an adult supervisor, and an institutional application. An adult-only role and a role with unknown age rules stay out of that view. Jordan can read the complete handoff before leaving and can use the standard browser Back button to return to the same filter state without entering a birth date or making an account.

**Evelyn, 76, older adult exploring a recurring group.** Evelyn prefers to call, uses a tablet with large text, and avoids travel after dark. She looks for a weekday morning event and selects a senior center walking group. The detail page states the meeting point, indoor weather fallback, first-visit procedure, and an official number in readable text. When a program is full or expired, equivalent alternatives are offered where available. Evelyn succeeds by identifying whom to call and becoming able to explain when she can attend.

**Samira, 39, caregiver coordinating a visit.** Samira looks for an activity she can attend with her father and may only have a short break to browse. She needs transport, seating, cost, and whether companions are welcome. She compares two listings, prints a compact detail page, and shares it without creating a profile for either person. The journey succeeds when she finds the companion policy and a host contact for anything uncertain. A banner should never infer disability or ask for a diagnosis to unlock the access fields.

**Luis, 28, newcomer learning English.** Luis moved recently, uses inexpensive prepaid mobile data, and wants a conversation group where Spanish is welcome. He selects an area by its human-readable label and filters for language actually offered at the activity. The card and detail distinguish the language of the program and the language available for sign-up help. The page stays usable on a slow connection. If translated interface copy is available, accessible language controls and correct language tags support it. Luis can tell which information a host confirmed even if the interface itself is in English.

**Devin, 34, blind keyboard and screen reader user.** Devin wants to volunteer with a library and needs to know whether a role supports remote orientation before attending in person. Landmarks, result counts, headings, and standard tab order make the directory navigable. When filters submit, the page puts the result count and applied filters in a predictable location. Decorative imagery does not add noise. Devin succeeds when he can choose a role and reach the host contact using the keyboard alone, including when the host link has become unavailable.

**Nia, 45, wheelchair user and shift worker.** Nia looks for an evening activity with an accessible arrival route and restroom. A listing that labels entry as step-free but has an unknown restroom is clear about each feature. Strict filters match only reported features. Nia can relax a filter and retain the others if supply is sparse. She succeeds by selecting an activity that meets her requirements or by identifying whom to ask for a specific answer. Mobility information belongs to venues and sessions. The site does not record Nia's access preferences in a profile.

**Pat and Claire, host administrator and directory reviewer.** Pat manages a library branch and needs to submit a repeating program without learning a complex CMS. Claire reviews one evening per week and needs to process verified changes efficiently. Pat submits information using a work contact and receives a reference code. Claire independently confirms the organization, reviews the required fields, and approves a specific version. When Pat changes the venue, Claire can preserve the prior public record for audit while independently updating or suspending it. A successful review includes a defensible reason and a clear renewal deadline.

### Walkthrough views

The resident path starts at the home area control, continues to results, then moves to details and an explicit official handoff. The return path preserves filters without a login. A printable view and canonical detail URL let a friend, librarian, or caregiver share a single result. If the directory is empty, walk the visitor back to area or filters and surface trusted phone and organization alternatives. A temporary service outage has a distinct message with a retry and resource route.

The host path begins with eligibility, proceeds to a short institution and program form, and ends with receipt and review expectations. All decisions come through an official organization contact that the reviewer confirms independently. A public correction path accepts structured details with a listing identifier and supports listing suspension while review is pending. The operator path prioritizes safety reports and due renewals before new submissions, because existing publication implies a responsibility for continued accuracy.


## 4. Information architecture and page specifications

### Route map

| Route | Purpose and phase |
|---|---|
| / | Home, pilot availability, and the main way into the finder. MVP. |
| /find and /programs/[slug] | Filtered directory and public program detail. MVP. |
| /volunteer and /volunteer/[slug] | Dedicated volunteer results and role detail. MVP. |
| /organizations and /organizations/submit | Eligibility, standards, submission, receipt. MVP. |
| /hosts/[slug] | Approved organization summary and currently public listings. Defer unless people need it to verify unfamiliar hosts. |
| /resources and /resources/[slug] | Guidance, editorial articles, and directory fallbacks. MVP. |
| /connection-project | Host-led approach and pilot status. MVP information page, activity after owner approval. |
| /campaigns and /campaigns/[slug] | Time-bounded calls to action with accessible materials. Later, when supply is established. |
| /impact | Methods and aggregate findings. MVP methods, data when eligible. |
| /about, /trust, /privacy, /accessibility | Scope, policies, response commitments, and contacts. MVP. |
| /report | Listing correction and safety concern entry. MVP. |
| /review and protected child routes | Private queue, review detail, history, renewals, reporting. MVP with restricted operator access. |

Keep primary navigation concise. Use Find activities, Volunteer, Resources, and For organizations. Place the project, impact, policies, and accessibility in the footer, with contextual home links to the flagship program and methods. The site name links home. The header compresses into a button and a native-style disclosure menu at narrow widths. Show the current item visually and with accessible semantics. Never require the mobile menu to reach search from the homepage.

### Home

Begin with a short purpose statement, such as “Find activities you can join in your community,” followed immediately by area selection and a “Find activities” button. State the current service area near the form. Show label, description, error, and unavailable states for the area control. If rollout has yet to begin, explain that the directory is in development and provide research resources. An unrecognized area can open the area chooser and national fallback links. Avoid collecting requests for future coverage during the pilot unless a staffed, privacy-reviewed process is approved.

Below the hero, show three entry links for a first activity, volunteering, and submitting as a host. A short trust strip explains that listings come from organizations and have a recent review. Link to the verification explanation from that text. Highlight a real public program only when there is an in-date approved listing. Progress information must derive from the dashboard or be presented as a pilot objective. Use one restrained photograph only if it can be licensed, optimized, and described accurately. Show no real participant photo without an appropriate release.

### Finder

Place area, activity type, and day or time around the top of the main content. Place age group, cost, drop-in status, languages, and access features in a clearly labeled filters disclosure or panel. On mobile, present controls inline ahead of results and include an Apply button. At wider widths, use a left panel and a right list with a heading, results count, applied filters, and Clear filters. Provide an explicit “Clear all” that preserves the selected area. Include a compact overview of the service boundary. Keep sitewide navigation quiet during browsing.

Each card displays the title, host, named area or neighborhood, next visit information, cost, eligibility, one or two practical facts, and a detail link. Program cards use a simple list, no infinite scroll, and 12 results per page. The title is the principal link. Keep additional controls outside its hit target so keyboard focus has one predictable order. Provide helpful empty states for filters and for unserved areas. A request error explains that the results could not load and offers retry and fallback. Direct links show the same result set for the same public filters and directory state.

### Program detail and volunteer role detail

Use a breadcrumb, program title, host display name, and official action above the fold. Follow with a definition list for schedule, cost, eligibility, format, venue, and registration. Place “What to expect on your first visit” before lengthy background. Show specifics such as whether newcomers join a group at a front desk, whether materials are available, what happens if someone arrives late, and what visitor accommodations have been confirmed. Give accessible arrival, restroom, sensory environment, companion rules, languages, and transport notes individual labels where available. Distinguish unknown and host-confirmed absence. Show the display timezone near the schedule when ambiguity is possible.

The main action is “Visit the host’s registration page,” “Call [host name],” or an instruction for approved drop-ins. Show the destination hostname next to an outbound application or registration link. Use the same browser tab by default, and preserve the directory filter state through browser navigation. “Report a correction” passes an opaque public listing identifier to the report page. The printed layout includes title, plain-text official contact, cost, confirmed date, accessibility facts, and last review date. An unavailable permalink renders a neutral page with a back-to-directory link and excludes previously approved contact, venue, and schedule data. A permanent slug can later redirect to a single approved replacement when an operator explicitly maps it.

The Volunteer landing page uses the same directory engine and card component, with program language replaced by role language. Volunteer detail gives approximate time commitment, ages, supervision and training expectations, role setting, host screening process in plain language, and a clear host-owned application. A referral links to the organization or its independently validated application provider. The pilot excludes private-home visits, informal rides, personal financial duties, and unsupervised one-to-one roles. Put the allowed roles policy near the organization submission link.

### Organization pages and private review

The organization landing page lists eligible host types and program criteria, explains the review cadence, and tells applicants what to prepare. The submission is one accessible form with logical fieldsets for the organization, listing, visit logistics, source, and contact. Conditional fields respond to listing type and explicit youth inclusion. Keep accessible disclosure and native form behavior when scripts fail. The draft exists in the current page and clears after successful submission. Sensitive personal stories, participant data, uploads, and volunteer applications have no field. Provide a compact preview and a submit button. A receipt includes an opaque code and approximate review time. A code alone cannot reveal the submitted record.

The private review index shows counts of urgent items, pending submissions, soon-to-expire listings, and reports with no owner. Default sort is priority then age, with filters for state, region, and assignment. Review detail compares proposed values against the current public version alongside source and verification fields. Include separate commands for request changes, approve, reject, suspend, and restore with a reason and confirmation for significant changes. Pending edits should never quietly replace visible information. The review log shows dates and prior decisions. Exclude private notes and operator details from public responses.

### Resources, campaign, project, and supporting pages

On Resources, organize content around tasks: prepare for a first visit, find activities for teens or families, support a friend, navigate access or cost, and host a welcoming group. Each article begins with an actionable summary, offers local or national next steps, and ends with sources and review date. Topic links go to prefiltered browse views only when they are sensible for the current service area. Teach what to ask a host, including accommodation requests and first-visit logistics. Keep articles editable as reviewed Markdown with stable slugs.

The Connection Project page explains the host model and shows rollout state, example session formats, and an accessible host guide. An official host opportunity can link from its program detail when permission and partnership status are recorded. Campaign pages have a start date, end date, local sponsor or site owner, one primary action, print-ready wording, a plain URL alongside any QR code, and material ownership information. On expiry, display a completed status and link to current opportunities. Collect no participant stories or public signups during the MVP.

The Impact page opens with what is measured and the reporting window. The About page explains the initiative, pilot scope, and governance ownership once designated. Trust describes verification, youth eligibility, removal, how to report, and the limits of listing review. Privacy explains processing and deletion by data category and identifies the approved operator. Accessibility explains available accommodations for the website and where to send feedback. Contact and form pages give expected staffed times. A missing page directs to the finder and homepage with a clear heading and a proper HTTP status.

## 5. Visual system, responsiveness, and accessibility

Use a calm institutional feel appropriate to a library bulletin or community center. Give the interface enough visual warmth through typography, generous spacing, and a few meaningful photographs. Avoid badges that imply a higher level of safety review than the operation performs. A textual “Details checked” label with a date is sufficient. A serif heading option can add warmth, but the reading and navigation styles use a system sans stack by default. Proposed heading typography is Georgia or a locally hosted, licensed Source Serif if the owner prefers it. Body text starts at 17 pixels with 1.55 line height. Use signed-off local font files only; the system stack keeps the initial build light.

| Token | Proposed value | Use |
|---|---|---|
| Ink | #202820 | Body text and headings |
| Forest | #254434 | Links, primary controls, and dark text treatments |
| Cream | #FAF7EE | Page background |
| Sage | #DDE7DA | Secondary areas with dark text |
| Clay | #854333 | Restrained emphasis and explicit warning borders |
| Paper | #FFFFFF | Form and detail surfaces |
| Border | #68786B | Outlines that communicate field boundaries |

Use underlines for inline links. Primary buttons use cream text on forest, with a geometry change or clear border for focus. Error treatment combines text, icon where useful, and an associated label. A proposed focus style uses a dark outer ring with a light separation band, with appropriate appearances on dark controls. Validate actual rendered combinations including hover, visited, disabled, focus, and forced colors. Use spacing tokens 4, 8, 12, 16, 24, 32, 48, and 64 pixels and a 70-character reading measure. The content container can grow to about 72rem. Build card, alert, button, link, input, radio set, details row, confirmation, and pagination as shared components before branching into individual features.

Target WCAG 2.2 AA. Validate at 320 CSS pixels, at 200% text zoom and at the relevant reflow configuration, with content and actions available. Target 44×44 CSS pixels for primary touch targets as a design choice. WCAG 2.2 AA target size criterion 2.5.8 sets a 24×24 CSS pixel minimum subject to its exceptions. Use real labels, grouped controls with legends, headings in order, visible focus, skip links, and text indicators. Preserve focus visibility around banners and menus. Native controls and regular pages are the default. Any client-side filter enhancement must retain native form navigation and a readable status announcement. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

At 320–599 pixels use a single column and full-width form actions where useful. At 600–959 pixels allow pairs for short fields, with room for translated labels. At 960 pixels and above the finder can use a dedicated filter column. Keep reading order consistent with visual order. On printing, remove menus and interactive decoration, and maintain public contact and detail readability. Support reduced motion by defaulting to static content and keeping animations optional. Test with JavaScript disabled, slow networking, and an interrupted form submission. Serve images in multiple sizes with dimensions, and set an internal budget of 150 KB compressed for critical HTML/CSS/JS combined on a typical listing route, excluding optional images.

## 6. Functional workflows and operating policy

### Finder semantics

Use a curated area picker and named supported subareas before adding distance or maps. No GPS, address autocomplete, or exact address input. An area controls which records are shown, plus sorting if a subarea has explicitly assigned coverage. Use a simple deterministic sort: next confirmed occurrence first, ongoing listings without a specific date next, title ascending, immutable public ID as tie-breaker. Explicitly expired, suspended, unpublished, and withdrawn records are excluded even when the visitor has a saved permalink. A hidden listing is also excluded from print, sitemap, search index, and public data endpoints. Disable result caching initially on publication-dependent responses.

Filter groups combine with AND, selected options within most groups combine with OR, and multiple desired access features combine with AND. Strict access filters require affirmative values, and age or family filters require explicit reviewed eligibility. A switch for results with unknown access may be added after testing. Filter values are controlled enums. Freeform search can be deferred to avoid sensitive text in query strings. Age and access filters can use canonical public URL tokens with no person identifiers. Avoid application logs and aggregate events containing raw query strings, and document infrastructure processing. Recommend copying the canonical detail link when sharing a result. A stale option token produces a readable instruction to clear the unavailable filter.

A listing expresses either confirmed occurrences or recurring guidance. For MVP, store a plain-language recurrence plus optional dated occurrences that the reviewer has verified. When the date is absent, use “Check the host’s schedule” and link to the official source. Never calculate an occurrence from a biweekly label alone. For one-off programs, hide the detail on passage of the final end time. Recurring listings with individual canceled dates may stay published with a reviewed replacement schedule or a clear cancellation. Treat ambiguous daylight saving times as requiring explicit validation.

### Organization intake and verification

1. Accept one listing per submission from an adult authorized to represent an organization. Collect organization name, official URL, work contact, proposed listing data, and a public evidence URL. Use structured fields and limited plain text. Offer accommodations for hosts that cannot complete the form through an approved official operator channel.
2. On receipt, create a private ticket with state pending and a stable identifier. Normalize duplicates using organization plus program name and venue. Flag possible duplicates for human review. Capture an audit entry for submission, rate limit, and show accurate failure states. Never publish because a claimant has an official-looking email.
3. Establish official identity through an independently found institutional website, municipal directory, school directory, or public agency listing. Confirm the contact using a separately sourced public switchboard or work domain. Under approved pilot outreach, record who confirmed eligibility and schedule, source path, date, verification scope, and the program's official contact. For public-source-only adult listings, use a distinct “Public source checked” status and obtain owner signoff for that sourcing practice.
4. Confirm program details, permitted use of content, registration destination, and any age, companion, access or cost claims. Youth listings require direct host confirmation of safeguards and age rules. Check venue against the approved geographic boundary and ensure both public address and program type fit the policy. Prefer official links over republishing host copy.
5. Release a reviewed immutable version with a public review date and next due date. Discuss changes through official contacts and record only necessary operational facts. A substantial change to destination, age range, host, venue, or safeguards triggers fresh review. For accuracy and safety concerns, suspend before review when the questionable item could lead to a harmful or wasted visit.
6. Show renewals due in 14 and 7 days on the review dashboard. Publish a new version or record a renewal with evidence. On reaching the due date, runtime checks hide the listing automatically. Remove or renew expired entries through the queue. The expiry policy works even if optional reminders and background jobs fail.

Host identity verification, program facts, and safeguarding evidence are distinct checks. Public copy should specify the scope of review and give the last-reviewed date. Only the host can confirm current capacity or give individualized accommodation guidance. The site never grants a venue a generalized safety certification. A dispute about listing eligibility goes through the organization channel and is reviewed using documented criteria. The public program should come back online only after an authorized staff member records the evidence and resolves the root cause.

### Safeguarding, reports, and privacy

Youth-facing browse uses publisher-defined eligibility and never asks a young visitor for a name, date of birth, school, personal phone, exact location, or story. Favor established programs in public staffed venues with clear official adult supervision and host-controlled permission. Require the operator to review the host's published or directly attested approach to staff and volunteer screening, conduct, supervision, parent or guardian permission, incident handling, and a named organizational safeguarding contact. Display age bands, adult accompaniment or consent requirements, supervision, and official host links. Allow family activities only when the requirements are explicit. Keep adult-only and unknown-age programs out of youth results. The CDC prevention guidance identifies organization-level controls including screening, interaction rules, monitoring, safe settings, response, and training. [CDC youth-serving organization policies](https://stacks.cdc.gov/view/cdc/7538/)

Moderation covers public listing content and communications from organizations. It excludes community feeds, participant profiles, comments, messaging, participant galleries, peer matching, and volunteer pairing with vulnerable individuals. Review descriptions for discriminatory requirements, hidden fees, unofficial contact, coercive claims, dangerous venues, and irrelevant promotions. Avoid deciding that a protected identity or dedicated eligibility is inherently unsafe. Verify the purpose and local policy for programs intended for a particular group. On listings outside the publication policy, record a structured rejection reason and use the organizational resubmission route where appropriate.

Use a report form with a listing code, a category, and structured options for wrong information, accessibility issue, or safety concern. Provide clear links to an official host phone or office for direct assistance and appropriate local emergency guidance for immediate danger. Pilot intake should avoid attachments, personal allegations in free text, and optional personal contact from minor visitors. If triage needs follow-up, publish a staffed adult/operator route with approved intake language that instructs users to avoid names or identifying information about minors. Under the proposed schedule, a safety report is reviewed on the next staffed check, and routine accuracy reports within two business days. Publish hours only once coverage has been approved and rehearsed. When credible risk is present, remove the listing from all public paths before deciding what additional review or referral is required. The operator records times, categories, action and assigned owner in restricted records, consults the approved jurisdiction-specific escalation policy, and avoids conducting an independent investigation or soliciting sensitive reports.

Before U.S. release, the operator must confirm applicable child privacy, consumer privacy, accessibility, public records where relevant, contracts, and mandatory reporting rules for the actual jurisdiction and role. FTC describes COPPA coverage for operators of services directed to children under 13 and other operators with actual knowledge of collecting personal information online from a child under 13. The design intentionally avoids youth accounts and routine identifiers. Review the actual implementation including request metadata, third-party processors, tools, and retention before opening it to families. [FTC COPPA rule and updates](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa)

Proposed data lifetimes are 90 days after closure for rejected submissions and closed routine reports, active affiliation plus 90 days for private host contacts, 12 months for minimal administrative audit data, and 12 weeks for rolling weekly aggregate referral counts. Approved public listing records may be retained as archived references subject to the agreed content rights and retention schedule. Safety records use an approved safeguarding schedule and hold process. Set provider logging to the shortest available operational window and verify how infrastructure and backups handle copies. A weekly review shows items due for deletion, supports approved holds, and logs record category and date without copying the deleted contents. Document who handles deletion requests, identity verification for business contacts, confidentiality terms, and access revocation. Keep administrative functions inaccessible to the public and collect no visitor tracking cookies for the MVP.


## 7. Architecture, data contracts, and GitHub

### Proposed technical shape

Use Astro with TypeScript, its Cloudflare adapter, one Worker deployment, and a D1 SQLite database. Render policy and editorial pages through Astro content collections. Server-render directories and details using native forms and shared components. Keep state in request parameters and database records. Use a managed access gateway with identity-provider MFA for operator routes. The browser receives only a purpose-built public view, so publishing and removing records have a single enforcement point. If platform compatibility or policy changes, preserve the same HTML forms, projection, and SQL migration contracts and substitute another supported SQLite-backed host. Run a local integration spike before pinning the stack.

| Path | Role |
|---|---|
| src/pages | Public routes, operator routes, form handlers |
| src/components | Layout, form control, panel, listing card, schedule summary, result state |
| src/content | Resources, campaign metadata, and public editorial copy |
| src/lib/directory | Listing read queries, filter validation, ordering and public projection |
| src/lib/review | Authorization and review state transitions |
| migrations and fixtures | Ordered schema changes and synthetic local records |
| tests | Unit, migration, accessibility smoke, and browser tests |
| docs | Implementation decisions, operator instructions, release checklist, measurement definitions |
| .github/workflows | Validation checks with minimal permissions |

Initialize the Git repository locally if an implementation is requested. The proposed remote is private initially, with access restricted to authorized maintainers. Keep reviewer evidence and real submissions outside Git. Commit a lockfile, formatter settings, ignores for local environment and DB files, a sample environment file with names only, and instructions for starting a synthetic demo. Set the primary branch to main and use a protected pull request workflow where supported by the chosen plan. Require passing format, lint, typecheck, unit, migration, build, and browser checks. Avoid configuring production deployment during scaffold work. Use a release tag and a documented rollback reference when deployment is separately authorized.

Expose script interfaces for install, local development, local database reset and seed, test, lint, check, and build. For example, document npm ci, npm run db:migrate:local, npm run seed:demo, npm run dev, npm run check, and npm run test:e2e. Bind local and remote databases explicitly and use isolated preview, test, and production names. The fixture generator refuses remote bindings and stamps records as demo data. Client and browser test artifacts contain synthetic data only. Pin the runtime and compatible dependency ranges and update them through small tested changes. Confirm adapter and runtime behavior against provider documentation at build time.

### Schema and invariants

Use migration-enforced primary keys, foreign keys, and status CHECK constraints. Keep slugs stable, normalized, and unique. Use UTC timestamps for transitions and instants plus an explicit IANA timezone for schedules. Preserve a distinct unknown value for access and cost fields. The examples below describe the minimum contract and can be implemented with ordinary relational columns or validated, bounded JSON for immutable revision details. Index named area, kind, active version, due date, report state, and host identifier. Run migration checks on a clean database and on a fixture with earlier versions.

| Entity | Required fields and integrity |
|---|---|
| areas | ID, unique slug, public label, region identifier, IANA timezone, enabled flag. Used for curated coverage and form whitelisting. |
| organizations | ID, public name, official URL, organization type, identity review state, review evidence reference, active flag. Use a separate private contact table. |
| organization_contacts | Organization ID, institutional work email or switchboard, use purpose, confirmed_at, deletion_due_at. Never included in a public serialization except deliberately published institutional fields in a listed revision. |
| listings | ID, organization ID, stable slug, kind program or volunteer, publication state, nullable active_revision_id, created_at, updated_at, row_version. Enforce that the active revision belongs to the same listing. |
| listing_revisions | ID, parent ID, title, public summary, first visit, area ID, categories, eligibility flags and age limits, cost enum and note, application type, official website and public phone, venue and public address, access facts, offered languages, recurrence, reviewed_at, review_due_at, approval kind, youth check flag. Edits create new revisions. |
| occurrences | Revision ID, starts_at, ends_at, timezone, status, alternate instructions where applicable. End must follow start. |
| submissions | Submitted fields, organization or claimed affiliation, submitter work contact, state, assigned operator, submitted_at, closed_at, deletion_due_at, unique idempotency key. Reference a listing for proposed edits. |
| verification_checks | Organization and optional revision references, criterion, result, restricted source reference, operator, checked_at, next review, short note. Use a finite criterion taxonomy. |
| reports | Listing ID where applicable, category, structured detail, priority, state, created_at, resolved_at, deletion_due_at, operator. Keep raw intake and public snapshots separated. |
| audit_events | Actor ID, target type and ID, action, previous and resulting states, timestamp, reason code. Restrict access, omit copied contact details, and add privileged read logging if available. |
| weekly_activity | Week, approved coarse geography, action type, count. Unique key by week, geography, and action. No visitor row. |
| partner_period_totals | Partner, reporting month, program identifier, scheduled and held sessions, visits, optional reported directory referrals, source type, completeness, reviewer, status and correction version. No names or contact rows. |
| reporting_periods | Period bounds, updated_at, data completeness, aggregate release state, public disclosure notes. Public figures come from a reviewed snapshot. |

Public queries share one predicate: enabled area, active approved host, listing state published, approved active revision, review deadline in the future, and a still-applicable schedule. Apply the youth flag and explicit age eligibility in the same database-backed query used for public filters and recommendation links. A program detail can be publicly discoverable from the adult directory and still display its precise age requirements. Do not link an adult-only listing as a youth alternative. Where an alternate or outbound redirect is used, resolve the allowed destination from the active listing and never accept an arbitrary redirect URL from the request.

Moderation transitions use optimistic concurrency. Approval checks the expected row version and valid evidence, updates the active revision, and writes one audit event in the same atomic DB operation. A stale update returns a conflict and reloads the comparison without applying it. Suspending a host hides all related listings through the shared predicate. Restoring the host does not restore previously suspended listing states. Use migrations that add fields before removing old data. A pre-release backup and restore rehearsal should demonstrate compatibility and reapply urgent suspensions after restoring older data.

### HTTP, authorization, and resilience

Use GET for pages and filters. Use POST for submissions, reports, review actions, and optional aggregate event updates. Return 303 to a generic receipt after successful public form submission. Distinguish field errors (422), rate limits (429), conflicts (409), and temporary failures (503). Successful detail routes return 200, unknown IDs return 404, and known withdrawn routes may use a neutral 410 when publishing knowledge of the prior URL is appropriate. Reset any unsupported filter explicitly. The forms must remain usable on reload and retry. Generate random idempotency tokens and persist a unique admission key or its digest. Do not create two records after a retry with an equivalent token.

Authenticate protected review routes at the gateway and verify signed access identity in the application using the configured issuer and intended audience. Check an active role or operator allowlist on every read or write of private data. Ensure the origin and alternative provider URLs cannot bypass authentication. Disable public indexing for administration and receipt routes. Use origin checks and CSRF protection on privileged mutations, server-side validation, parameter binding, and HTML escaping. Render submitted text as plain text in review. Restrict external URLs to HTTPS and approved official destinations after review. Open candidate URLs through a human-controlled workflow and avoid arbitrary server-side fetching or automated validation of unreviewed inbound domains. Set a restrictive content security policy compatible with the implemented assets, use protected secret bindings, and withhold referral URL details via a no-referrer policy where practical.

If a DB read fails, return a useful outage page with general fallback links. If a write succeeds but its receipt fails, the repeated token lets the app display the original generic receipt. If an optional count write fails, the user still reaches the official host link. Critical workflows have health signals for stale verification backlog, failed writes, privacy removal backlog, and public route availability. Keep notification wiring optional until an approved staffed mailbox exists. Turn off write routes with an operator switch independently of read routes. The static resource pages should remain available during an intake pause.

## 8. Hosting, integration, and cost envelope

Run locally and assess compatibility before any external account is connected. Proposed low-cost production path is Cloudflare Workers with D1 and a separately approved managed access gateway. Free Workers documentation currently lists 100,000 requests per day and a 10 ms CPU allowance per invocation. The published standard paid examples start with a $5 monthly subscription before any variable usage. Verify plan terms, D1 usage limits, and gateway seat terms when opening accounts. Use provider estimates only after real request and query volumes are known. [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/)

| Line | Proposed planning envelope and trigger |
|---|---|
| Local development and synthetic preview | $0 in additional hosting spend. Use sandbox data. A public preview is a separate authorization. |
| Web compute and DB | Aim for included usage with $0 core hosting at pilot scale where limits fit. Use a $5–$15/month planning allowance if paid compute or overages become necessary. |
| Domain and email | Budget $15–$40/year for a domain assumption and $0–$10/month for basic operational mail depending on providers and ownership. Treat renewal price and taxes as unknown until quoted. |
| GitHub and CI | Use included minutes when they fit. Keep billing alerts or spending limits as available. Private repository allowances depend on plan. |
| Human operation | Initially reserve 2–4 hours per week for listing maintenance and reporting, plus pilot onboarding and moderation coverage. Track actual hours against backlog before expanding. |

[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

Prefer simple links, official phone contacts, and manual confirmation over consuming APIs. External providers may have licensing, consent, integration, and attribution conditions. Consider importing host-supplied CSVs only after ownership and refresh agreements. Validate imports into staging, match stable partner identifiers, show a diff, and require publication review. Avoid general scraping. A scheduled link audit, when approved, should operate on allowlisted official URLs, use conservative frequency, and produce review work items. It cannot renew verification on its own.

For launch, define warning thresholds under the account's actual limits for queries, storage, function runtime and build actions. Verify the busiest browse route under anticipated traffic using synthetic local or authorized staging load. Add an emergency maintenance mode and written recovery steps. Store backups according to the approved retention policy and test restoration in an isolated environment. Backups and staging never become public downloads. Recovery planning should account for an accidental moderator account removal, an external registration link that changes without notice, or a vendor service becoming unavailable.


## 9. Local pilot, campaigns, and The Connection Project

Choose a U.S. city or county only after comparing a few candidates on directory gaps, travel distances, public transit, variety of youth and older-adult programs, language and disability access, and available local operating support. A geography with sufficient program supply and a reachable institutional anchor is more actionable than a large metro with no host support. Document neighborhood coverage rather than implying that the whole county has equivalent access. Start with at most three named subareas. Proposed inventory target is 15–25 programs and 5–10 volunteer roles across at least three kinds of institution. It is a readiness target and is flexible if the initial area is smaller.

During the initial synthesis, gather official information privately without contacting organizations or publishing a directory. Work with synthetic data for the software. Once authorized, invite an institutional anchor and one or two hosts with complementary audiences. Give each an onboarding checklist, point of contact, expected response window, and choices about how public descriptions can be reused. Use partner agreements to confirm documentation responsibilities and allow host withdrawal. If a program has no public address or public contact and cannot safely be published, keep it out of the directory and learn which institution might offer a suitable alternative.

Before public promotion, walk the route from browser search to registration for each listing, including phone numbers, cost, transit directions where they are provided, and what happens after arrival. Spot check supply across different time windows and explicitly note coverage gaps. Test offline referrals through a one-page print handout given to approved host desks. Place the plain URL next to any QR code so residents can enter it manually. Build no overflow contact list during the initial pilot. If interest outpaces supply, show current options and use the pilot review to prioritize additional programs.

### The Connection Project

The flagship pilot pairs a willing institutional host with a repeatable gathering. The proposed starting format is a free weekly session for six weeks in a staffed library, recreation room, or equivalent community venue. A host can choose an art table, shared reading hour, hobby circle, or structured community service session. Each format offers a clear activity with low social pressure. Newcomers can join a task independently and decide whether to talk. The host agrees to publish what a first visit looks like, who will greet people, where to enter, access details, and when the next meeting occurs.

Nobody Alone supplies a one-page launch guide, listing copy structure, accessible poster, and aggregate reporting template. The institution owns delivery, site supervision and accessibility arrangements, host registration and permissions, staffing, cancellation communication, and local escalation. Establish a design walkthrough with the host before promotion. Assign a trained greeter and a backup, describe the route to the room, state whether visitors can arrive late, and create a quiet alternative if the venue supports it. A typical session could use ten minutes for arrivals, forty minutes for the shared activity, and ten to close and introduce the next date. Encourage predictable routines through an accessible public schedule. Verify staffing and supplies before holding each session.

Hold a brief review midway. If no one arrives, check whether the public instructions were clear and whether the time or location is realistic. If people arrive but dislike the format, host feedback can drive adjustments for the second half. If an access or safety concern arises, the host applies its procedures, the operator separately reviews listing visibility, and both record what can be shared without participant identifiers. After six weeks the host can continue, revise, or end. Publish a clear close date when applicable and link to a vetted alternative.

### Awareness campaigns

Run the first campaign after enough listings are active to support the demand. A pilot proposal is “Try one community activity,” with a printable flyer, a homepage navigation link and a counterpart host toolkit. The single action is to select a confirmed activity and understand what happens upon arrival. Another approved campaign could invite established organizations to start a recurring session. Each campaign needs an owner, start and end dates, editorial review, translation or partner review where applicable, distribution permission, and a measurement plan. Use context-appropriate reporting codes for specific approved campaigns if this adds useful aggregate information. Use static printable assets and add no third-party tags or user-generated stories during the MVP.

## 10. Measurement and impact dashboard

The dashboard should distinguish verified supply, activity on the website, host-reported participation, and optional outcome learning. Public reports should make the denominator and time window visible. Report empty or incomplete status instead of displaying zero when no measurement was collected. Establish a baseline inventory before promotion and record coverage and quality during the pilot. Use the following definitions in an operator runbook and display readable versions in the site.

| Metric | Definition and interpretation |
|---|---|
| Active programs and roles | Count public active listing IDs as of the snapshot time, broken out by kind. One listing remains one regardless of number of dates. |
| Active host organizations | Distinct host IDs with at least one currently active listing in scope. An organization that submitted but never published is excluded. |
| Completeness of practical details | Active listings with confirmed cost, eligibility, schedule path, public handoff, first-visit explanation, and access status recorded, divided by active listings. Report “unknown” access feature counts alongside this measure so administrative completeness is visible separately from confirmed accessibility. |
| Site handoff actions | Number of recorded outbound registration or institutional phone actions by week, where intentionally instrumented. Events are actions and may include repeats. Give direct or no-script flows equal usability and report tracking coverage limits. |
| Held sessions | Count of eligible Connection Project or reporting partner sessions that the host said took place during a period. Keep scheduled sessions as a separate denominator. |
| Participant visits | Sum of aggregate attendances across eligible reported sessions. One person attending twice can contribute two visits. Never label this count as unique people. |
| Reported directory-attributed visits | Aggregate visits where the participant voluntarily reported using Nobody Alone to find the activity, collected by participating hosts without personal details. Describe participating host and session coverage. Exclude silent or unknown responses from attribution counts and distinguish missing responses. |
| Verification freshness | Number of live listings with their last review within the current threshold divided by active listings, accompanied by the number of items awaiting renewal. |
| Correction response | Median elapsed staffed time from receipt to first triage among cases with complete timestamps. List number received and unresolved, separately from response time. |

The primary pilot success measure is directory-attributed visits recorded by hosts with documented coverage. That directly connects site discovery to real participation, while leaving uncertainty about people who would have attended anyway. A secondary service measure is successful next-step identification in usability tests. Proposed pilot learning thresholds are at least 80% completion across 10 independent task attempts, at least two hosts returning usable aggregate reports, and at least 90% of published records containing the required logistics fields in a spot check. These are proposed rollout gates, not observations. Hold or revise rollout if the denominators are too small or youth and access tasks fail despite the average passing.

Partner reporting can be a secure aggregate template rather than an online form in the first cycle. Hosts tally visits during sessions they manage. For the voluntary discovery question, hosts can record aggregate responses without linking them to registration. The operator enters a month and program ID, writes source type and completeness, and reconciles totals against submitted sessions before approval. Reject attributed visits above total visits and held sessions above scheduled sessions unless the report is corrected. Keep corrections versioned and record the publication date for any revised aggregate. Repeated attendance can be discussed qualitatively with hosts. Estimating unique participants requires a separate lawful design and is deferred.

Suppress small breakdowns under a proposed threshold of 10 visits and omit complementary rows when they would let a reader derive a suppressed value. Start with regional summaries and avoid youth-specific or demographic breakdowns in public pilot tables. Use a plain table with period, count, and notes. Add charts only when several periods have meaningful data and a table accompanies them. The reporting snapshot must preserve definitions and scope so a prior month remains interpretable. Show example data only in local development with an obvious synthetic label. For a later adult-only outcome evaluation, consider whether a validated measure, consent protocol, missing-data analysis and an evaluation partner are viable. The MVP requires no loneliness screening and no visitor-level outcome tracking.

## 11. Roadmap, acceptance, testing, and release gates

### Phases and exit criteria

| Phase | Work | Exit criteria |
|---|---|---|
| 0. Scope and local demo | Confirm working assumptions, implement UI shell, realistic synthetic fixtures, policy drafts and a first visitor journey | Local app works with no credentials, all demo records are marked, no production resources configured |
| 1. Directory and operating loop | Schema, publication read rules, public pages, review state machine, staff-only routes and manual intake review | Every public route honors suspension and expiry, reviewer can go from submission to renewal, and canonical links work |
| 2. Pilot readiness | Accessible forms, resources, operational coverage, legal and name checks, cost review, backup drill, pilot data process | Owner signs off on jurisdiction, responsibility, privacy, technical QA, and outreach boundaries |
| 3. Authorized pilot | Verify real listings and onboard hosts, pilot one recurring session series, publish the small area directory by separate authorization | Single-cycle report with real denominators, editorial corrections reviewed, safety process exercised |
| 4. Iterate and expand | Fix task barriers, add appropriate languages and host supply, optionally add approved data integrations | Technical and operating capacity recorded, host supply and quality stable, explicit decision to expand |

Plan roughly four to seven part-time weeks for the local MVP if the developer is familiar with the stack. Treat partnership and permission work as separate and potentially longer. Sequence the work so a complete synthetic demo can run before production operations begin. If time is short, keep the dashboard as a methods page, use manual aggregate entry and reviewer queue polling, and defer campaign galleries, maps, translations beyond supported capacity, host accounts, mailing, and automated imports. Keep verification, safeguards, and the fallback paths in the first build.

### Acceptance criteria

| ID | Observable release behavior |
|---|---|
| DIR-01 | Given an area and valid filters, the same URL produces the same result set for the same snapshot. Pagination has stable order, accessible names, and no repeated records when the underlying data is unchanged. |
| DIR-02 | Expired, suspended, and unapproved fixtures never appear on directory, details, public projections, or sitemap. Direct saved links show a neutral unavailable page. |
| DIR-03 | Unsupported areas and empty combinations give distinct, useful recovery paths. DB failure yields an outage path with fallback resources. |
| YTH-01 | Teen results omit adult-only, age-unknown, and missing-safeguard fixtures. Approved results show supervision and permission requirements before any external handoff. |
| ACC-01 | Users can navigate key pages and complete valid forms at narrow width, by keyboard and on mobile screen readers. Relevant WCAG checks and manual results are recorded. |
| SUB-01 | A valid host form returns one receipt and private ticket after duplicate retries. Invalid or hostile text cannot become public HTML. |
| OPS-01 | Concurrent stale approval fails without replacing a newer reviewed version. A valid suspension hides relevant records immediately. A restore requires review and reason. |
| PRIV-01 | Public responses and logs reviewed by the release owner contain no submitted private work emails, safeguarding notes, raw query strings, or visitor identifiers from application instrumentation. Approved provider data handling matches the privacy page. |
| VOL-01 | Volunteer details expose the host, age and training expectations, and official application. Unauthorized role types or unverified application destinations cannot publish. |
| IMP-01 | Every public number has a period, source type, definition, and disclosure decision. Pending data display as missing and suppressed cells cannot be reconstructed from totals. |
| EDIT-01 | Policy, resource, campaign, and flagship pages use truthful stage and partnership language. Sources appear on relevant articles and fictional fixtures never appear after live release. |
| REL-01 | A rehearsed rollback, origin authorization test, and moderation outage exercise pass before public launch. |

### Persona-based scripts

Use fresh browser sessions and synthetic fixtures. For each script capture date, browser, device, assistive technology if used, success or failure, observed blockers, severity, and one short quote with permission if the research protocol allows. Record assistance given and count unassisted completion separately. Never ask a participant to disclose private circumstances or identify other people for a test. Recruit adults for initial formative work. Any later participation by minors runs through an approved adult supervisor or institution, consent and assent as applicable, and documented testing procedures.

| Script | Setup, task, and expected behavior |
|---|---|
| T01 Maya | Start on a 360-pixel mobile view with five fixture programs, including an adult-only club and an unknown-age club. Find a free teen art group. Read back eligibility, supervision, permission, and who runs it. Both inappropriate fixtures remain absent. |
| T02 Jordan | Open Volunteer with text-to-speech. Find a supervised teen role on a weekend. Open the host application and use browser Back. Filter state returns, and the application requires no platform account. Include one fixture that fails volunteer policy. |
| T03 Evelyn | Set local tablet zoom and find a morning option without email registration. Confirm the printed phone number and whether the host expects a call. Repeat with that listing marked expired, and verify a useful alternative. |
| T04 Samira | Compare two listings and print one to share. Identify companion eligibility and distinguish a confirmed bus stop from an unverified transport note. The print view exposes no contact information beyond the public host details. |
| T05 Luis | Simulate a slow connection, find a Spanish-supported group, and distinguish group language from sign-up language. Repeat with scripts disabled and confirm the full route works. |
| T06 Devin | Use NVDA with Firefox or an equivalent real screen reader setup. Navigate through landmarks and submit filters with a keyboard. Identify count, selected filters, first result, and handoff. Repeat on a form with multiple field errors and confirm error summary links reach their fields. |
| T07 Nia | Combine evening, step-free entry and accessible restroom. Only affirmative matches appear. Clear one filter and find a listing that labels an unknown feature. Check forced colors and zoom for legibility of the status text. |
| T08 Pat and Claire | Submit twice after simulating loss of receipt. Confirm one ticket. Approve a listing, submit a venue change, and attempt concurrent approval from stale browser tabs. Then suspend and verify absence on every public surface. |
| T09 Operator incident | Submit a structured youth safety concern. Another operator attempts access without the assigned role. Confirm restriction, record a provisional suspension, and verify the listing disappears. Restore the DB in an isolated test environment, replay suspension, and confirm no accidental republish. |
| T10 Reporting owner | Enter a period with one missing host, one corrected aggregate, a small-cell case and zero real visits for a reported session. Verify the public display differentiates recorded zero, missing data, and suppression, with correct denominators. |

### QA and launch checklist

- [ ] Validate all scripts and run build, lint, type, unit, migration, and browser tests on a clean checkout. Keep check output attached to the release.
- [ ] Manually review keyboard reachability, zoom, small screens, contrast, VoiceOver on iOS, NVDA on desktop, slow and interrupted requests, and print. Check accessibility on official handoffs where feasible and give a host phone alternative where available.
- [ ] Test empty data, invalid region, malformed filters, duplicate form submission, conflicting edits, site and DB outage, schedule expiry around a timezone change, and urgent suspension after restore.
- [ ] Review form limits, bot defenses and user recovery, authorization on all provider domains, secrets and logging, provider retention, backups, deletion and list review jobs, and fail-closed settings.
- [ ] Confirm all public content is authorized and refreshed. Remove synthetic data, preview SEO tags, sample partner logos, and example metrics from any approved production build.
- [ ] Verify administrative and public contact paths, publish hours, train named operators, and rehearse report triage and referral. Confirm fallback coverage for holidays and site unavailability.
- [ ] Obtain documented approval of the name, jurisdiction, hosting costs, pilot geography, publication criteria, youth listing policy and partner outreach. Obtain deployment authorization separately.
- [ ] Once separately authorized, perform a limited launch and verify the public landing, finder, detail handoffs, expiry, policy pages, and operator access from a fresh session. Keep a rollback reference and incident owner.
- [ ] Review inventory and maintenance weekly during the pilot. Record what changed, what visitors could accomplish, what host reports covered, and whether the next cycle should continue, pause, or narrow.

## 12. Claude Code execution brief and source bibliography

### Implementation instructions for Claude Code

Use the companion [CLAUDE.md](./CLAUDE.md) as the short repository instructions. Keep this specification beside it at the repository root or update its link. Merge the instructions if the repository already has a CLAUDE.md. [Anthropic Claude Code FAQ](https://support.claude.com/en/articles/14554922-claude-code-user-faq)

Treat this document as product input. If an existing repository is provided, inspect its instructions and verify ownership and scope before modifying it. Start with a local-only branch or checkout. Keep the proposed build independently configurable from any Tidelight project. Use fictional organizations and reserved example destinations. Implement the smallest vertical slice first: area selection, list, one detail page, one approved versus stale fixture, and an accessible official handoff. Verify it works through normal navigation without JavaScript. Create a short decision record if a documented proposal must change for compatibility.

Next add the schema, private submission and review queue, approval and suspension actions, concurrency behavior, and shared public eligibility predicate. Add form validation and receipt behavior before exposing the route in public navigation. Build volunteer view by extending the common directory queries rather than copying them. Add accessible resource pages, pilot-facing policies, and a dashboard that explains methods without figures. Finish with local fixture-based coverage for the acceptance criteria and plain operational documentation. Use synthetic tests to exercise expiry and suspension without waiting for real dates. Do not configure production credentials, deploy, buy domains, send mail, submit forms to organizations, or enable paid services without further user authorization.

At the end of each implementation increment, provide the exact local run steps, paths changed, tests run with their outcomes, and any open owner decisions or genuine blockers. Maintain traceability from acceptance IDs to tests or documented manual checks. A skipped check must include the reason and owner before it can be treated as a release task. Keep editorial changes small and source claims footed. The eventual owner can make decisions in phases and revise proposed defaults without rewriting the operating model.

### Bibliography and verification scope

The following pages were checked for this plan in December 2026. Dates identify publications where relevant. Provider terms, legal applicability, and live listing information require separate confirmation for the actual pilot.

- WHO Commission on Social Connection, 2025. Global estimates and international social connection response. [From loneliness to social connection](https://www.who.int/publications/i/item/978240112360)
- U.S. Surgeon General, 2023. Definitions and community-centered policy recommendations. [Our Epidemic of Loneliness and Isolation](https://www.ncbi.nlm.nih.gov/books/NBK595227/)
- OECD, 2025. Cross-country differences, comparability, and patterns of in-person interaction. [Social Connections and Loneliness in OECD Countries](https://www.oecd.org/content/oecd/en/publications/2025/10/social-connections-and-loneliness-in-oecd-countries_d6404192.html)
- CDC MMWR, 2024. 2022 survey results in participating U.S. jurisdictions. [Loneliness, Lack of Social and Emotional Support, and Mental Health Issues](https://www.cdc.gov/mmwr/volumes/73/wr/mm7324a1.htm)
- Recent systematic review and meta-analysis across the lifespan. Intervention evidence with heterogeneous studies and endpoints. [PubMed PMID 41129341](https://pubmed.ncbi.nlm.nih.gov/41129341/)
- Systematic review and meta-analysis of community-living older adults. Context and certainty for specific approaches. [PubMed PMID 38200279](https://pubmed.ncbi.nlm.nih.gov/38200279/)
- United Way 211. National entry point with local service referral. [Get Help](https://211.org/get-help-0)
- Administration for Community Living. Local aging-service referral point for U.S. older adults and families. [Eldercare Locator](https://eldercare.acl.gov/home)
- Idealist. Operator statement on the 2025 VolunteerMatch merger. [Merger FAQ](https://www.idealist.org/en/about/merger-faq)
- Meetup. Official membership eligibility and platform terms. [Terms of Service](https://help.meetup.com/hc/en-us/articles/360027447252-Terms-of-Service)
- Chicago Public Library. Example of an institutional local program calendar with registration, eligibility, and accommodation information. [Chicago Public Library events](https://chipublib.bibliocommons.com/v2/events)
- W3C. Accessibility recommendation and conformance criteria. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Federal Trade Commission. Scope and current rule materials. [Children’s Online Privacy Protection Rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa)
- CDC, 2007. Established organization-level youth safeguarding policy and procedures. [Preventing Child Sexual Abuse Within Youth Serving Organizations](https://stacks.cdc.gov/view/cdc/7538/)
- USPTO. Federal searching as one component of working-name clearance. [Federal trademark searching](https://www.uspto.gov/trademarks/search/federal-trademark-searching)
- Cloudflare. Hosting and database allowances and billing. [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- GitHub. Actions quota, storage, and billing terms. [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
