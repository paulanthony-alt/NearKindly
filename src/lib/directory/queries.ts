import type { SqlDatabase } from '../db/types';
import { PAGE_SIZE, type Filters } from './filters';
import { PUBLIC_FROM, YOUTH_RULE, publicListingRule } from './public-rule';
import { projectListing, type ListingRow, type PublicListing, type PublicOccurrence } from './projection';

export interface PublicArea {
  slug: string;
  label: string;
  timezone: string;
}

export type ListingKind = 'program' | 'volunteer';

/** Small helper so every placeholder is numbered explicitly (?1, ?2, ...). */
class Params {
  values: unknown[] = [];
  add(v: unknown): string {
    this.values.push(v);
    return `?${this.values.length}`;
  }
}

export function nowIso(now: Date = new Date()): string {
  return now.toISOString();
}

export async function listEnabledAreas(db: SqlDatabase): Promise<PublicArea[]> {
  const { results } = await db
    .prepare(
      `SELECT slug, public_label AS label, timezone FROM areas
       WHERE enabled = 1 ORDER BY sort_order, public_label, slug`,
    )
    .all<PublicArea>();
  return results;
}

export async function findEnabledArea(db: SqlDatabase, slug: string): Promise<PublicArea | null> {
  return db
    .prepare(`SELECT slug, public_label AS label, timezone FROM areas WHERE enabled = 1 AND slug = ?1`)
    .bind(slug)
    .first<PublicArea>();
}

const SELECT_COLUMNS = `
  l.public_id, l.slug, l.kind,
  r.id AS revision_id, r.title, r.summary, r.first_visit, r.categories, r.times_of_day,
  r.min_age, r.max_age, r.eligibility_note, r.youth_eligible, r.youth_check_complete,
  r.supervision_note, r.companions_note, r.cost, r.cost_note,
  r.application_type, r.official_url, r.public_phone, r.drop_in_note,
  r.venue_name, r.public_address, r.access_step_free, r.access_restroom, r.access_note,
  r.languages, r.signup_languages, r.day_types, r.transport_note, r.transport_status,
  r.role_setting, r.time_commitment, r.training_note, r.screening_note, r.schedule_kind, r.recurrence_text, r.reviewed_at, r.review_due_at,
  o.public_name AS host_name, a.slug AS area_slug, a.public_label AS area_label, a.timezone,
  (SELECT MIN(oc.starts_at) FROM occurrences oc
     WHERE oc.revision_id = r.id AND oc.status = 'scheduled' AND oc.ends_at > %NOW%) AS next_start
`;

function buildWhere(p: Params, now: string, kind: ListingKind, f: Filters): { sql: string; nowP: string } {
  const nowP = p.add(now);
  const clauses = [publicListingRule(nowP), `l.kind = ${p.add(kind)}`, `a.slug = ${p.add(f.area)}`];
  if (f.categories.length) {
    clauses.push(
      `EXISTS (SELECT 1 FROM json_each(r.categories) j WHERE j.value IN (${f.categories.map((c) => p.add(c)).join(', ')}))`,
    );
  }
  if (f.times.length) {
    clauses.push(
      `EXISTS (SELECT 1 FROM json_each(r.times_of_day) j WHERE j.value IN (${f.times.map((t) => p.add(t)).join(', ')}))`,
    );
  }
  if (f.days.length) {
    clauses.push(
      `EXISTS (SELECT 1 FROM json_each(r.day_types) j WHERE j.value IN (${f.days.map((d) => p.add(d)).join(', ')}))`,
    );
  }
  if (f.languages.length) {
    // Language the activity runs in, not sign-up help (T05).
    clauses.push(
      `EXISTS (SELECT 1 FROM json_each(r.languages) j WHERE j.value IN (${f.languages.map((l) => p.add(l)).join(', ')}))`,
    );
  }
  if (f.audience === 'teens') clauses.push(YOUTH_RULE);
  if (f.cost === 'free') clauses.push(`r.cost = 'free'`);
  // Strict access filters: only affirmative, host-reported values match. Combined with AND.
  if (f.access.includes('step-free')) clauses.push(`r.access_step_free = 'yes'`);
  if (f.access.includes('restroom')) clauses.push(`r.access_restroom = 'yes'`);
  return { sql: clauses.join('\n AND '), nowP };
}

export interface SearchResult {
  total: number;
  page: number;
  pageCount: number;
  items: PublicListing[];
}

export async function searchListings(
  db: SqlDatabase,
  f: Filters,
  opts: { kind?: ListingKind; now?: Date } = {},
): Promise<SearchResult> {
  const kind = opts.kind ?? 'program';
  const now = nowIso(opts.now);
  if (!f.area) return { total: 0, page: 1, pageCount: 0, items: [] };

  const countP = new Params();
  const countWhere = buildWhere(countP, now, kind, f);
  const countRow = await db
    .prepare(`SELECT COUNT(*) AS n ${PUBLIC_FROM} WHERE ${countWhere.sql}`)
    .bind(...countP.values)
    .first<{ n: number }>();
  const total = Number(countRow?.n ?? 0);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(f.page, pageCount);

  const p = new Params();
  const where = buildWhere(p, now, kind, f);
  const limitP = p.add(PAGE_SIZE);
  const offsetP = p.add((page - 1) * PAGE_SIZE);
  // Deterministic order (master plan section 6): next confirmed occurrence first,
  // then listings with no specific date, then title, then immutable public ID.
  const { results } = await db
    .prepare(
      `SELECT ${SELECT_COLUMNS.replaceAll('%NOW%', where.nowP)} ${PUBLIC_FROM}
       WHERE ${where.sql}
       ORDER BY (next_start IS NULL), next_start, r.title COLLATE NOCASE, l.public_id
       LIMIT ${limitP} OFFSET ${offsetP}`,
    )
    .bind(...p.values)
    .all<ListingRow>();

  return { total, page, pageCount: total === 0 ? 0 : pageCount, items: results.map((row) => projectListing(row)) };
}

export interface ListingDetail {
  listing: PublicListing;
  occurrences: PublicOccurrence[];
}

/**
 * A single public listing by slug, or null when it does not exist OR is not
 * public under the shared rule. Callers must not distinguish the two.
 */
export async function getPublicListing(
  db: SqlDatabase,
  slug: string,
  opts: { kind?: ListingKind; now?: Date } = {},
): Promise<ListingDetail | null> {
  const kind = opts.kind ?? 'program';
  const now = nowIso(opts.now);
  const p = new Params();
  const nowP = p.add(now);
  const row = await db
    .prepare(
      `SELECT ${SELECT_COLUMNS.replaceAll('%NOW%', nowP)} ${PUBLIC_FROM}
       WHERE ${publicListingRule(nowP)} AND l.kind = ${p.add(kind)} AND l.slug = ${p.add(slug)}`,
    )
    .bind(...p.values)
    .first<ListingRow>();
  if (!row) return null;

  const { results } = await db
    .prepare(
      `SELECT starts_at, ends_at, timezone, status, note FROM occurrences
       WHERE revision_id = ?1 AND ends_at > ?2
       ORDER BY starts_at LIMIT 8`,
    )
    .bind(row.revision_id, now)
    .all<PublicOccurrence>();

  return { listing: projectListing(row), occurrences: results };
}

/**
 * Up to `limit` current public listings to suggest when a saved link is no
 * longer available (persona T03). Uses only the hidden listing's area and
 * categories, never its content. Alternatives to a youth listing are drawn
 * only from youth-reviewed listings, so an adult-only listing is never offered
 * as a youth alternative (master plan section 7).
 */
export async function getAlternatives(
  db: SqlDatabase,
  slug: string,
  opts: { kind?: ListingKind; now?: Date; limit?: number } = {},
): Promise<PublicListing[]> {
  const kind = opts.kind ?? 'program';
  const now = nowIso(opts.now);
  const basis = await db
    .prepare(
      `SELECT r.area_id, r.categories, r.youth_eligible FROM listings l
       JOIN listing_revisions r ON r.listing_id = l.id
       WHERE l.slug = ?1 AND l.kind = ?2
       ORDER BY (r.id = l.active_revision_id) DESC, r.id DESC LIMIT 1`,
    )
    .bind(slug, kind)
    .first<{ area_id: number; categories: string; youth_eligible: number }>();
  if (!basis) return [];

  const p = new Params();
  const nowP = p.add(now);
  const clauses = [
    publicListingRule(nowP),
    `l.kind = ${p.add(kind)}`,
    `r.area_id = ${p.add(basis.area_id)}`,
    `l.slug <> ${p.add(slug)}`,
  ];
  if (basis.youth_eligible === 1) clauses.push(YOUTH_RULE);
  const catsP = p.add(basis.categories);
  const { results } = await db
    .prepare(
      `SELECT ${SELECT_COLUMNS.replaceAll('%NOW%', nowP)} ${PUBLIC_FROM}
       WHERE ${clauses.join(' AND ')}
       ORDER BY EXISTS (
           SELECT 1 FROM json_each(r.categories) a JOIN json_each(${catsP}) b ON a.value = b.value
         ) DESC,
         (next_start IS NULL), next_start, r.title COLLATE NOCASE, l.public_id
       LIMIT ${p.add(opts.limit ?? 3)}`,
    )
    .bind(...p.values)
    .all<ListingRow>();
  return results.map((row) => projectListing(row));
}
