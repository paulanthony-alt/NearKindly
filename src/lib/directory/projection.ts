/**
 * Purpose-built public view of a listing (master plan section 7: "The browser
 * receives only a purpose-built public view"). Only fields listed here can
 * reach a public page. Internal IDs, row versions, review evidence and private
 * contacts are never selected into ListingRow in the first place.
 */

export interface ListingRow {
  public_id: string;
  slug: string;
  kind: 'program' | 'volunteer';
  revision_id: number; // internal; used only to load occurrences, never projected
  title: string;
  summary: string;
  first_visit: string | null;
  categories: string;
  times_of_day: string;
  min_age: number | null;
  max_age: number | null;
  eligibility_note: string | null;
  youth_eligible: number;
  youth_check_complete: number;
  supervision_note: string | null;
  companions_note: string | null;
  cost: 'free' | 'paid' | 'sliding' | 'unknown';
  cost_note: string | null;
  application_type: 'website' | 'phone' | 'drop_in';
  official_url: string | null;
  public_phone: string | null;
  drop_in_note: string | null;
  venue_name: string | null;
  public_address: string | null;
  access_step_free: Tri;
  access_restroom: Tri;
  access_note: string | null;
  languages: string;
  schedule_kind: 'recurring' | 'dated';
  recurrence_text: string | null;
  reviewed_at: string;
  review_due_at: string;
  host_name: string;
  area_slug: string;
  area_label: string;
  timezone: string;
  next_start: string | null;
}

export type Tri = 'yes' | 'no' | 'unknown';

export type Handoff =
  | { type: 'website'; url: string; hostname: string; phone: string | null }
  | { type: 'phone'; phone: string; tel: string }
  | { type: 'drop_in'; note: string; phone: string | null }
  | { type: 'none' };

export interface PublicOccurrence {
  starts_at: string;
  ends_at: string;
  timezone: string;
  status: 'scheduled' | 'cancelled';
  note: string | null;
}

export interface PublicListing {
  publicId: string;
  slug: string;
  kind: 'program' | 'volunteer';
  title: string;
  summary: string;
  firstVisit: string | null;
  hostName: string;
  areaSlug: string;
  areaLabel: string;
  timezone: string;
  categories: string[];
  timesOfDay: string[];
  eligibility: { minAge: number | null; maxAge: number | null; note: string | null; label: string };
  youthReviewed: boolean;
  supervision: string | null;
  companions: string | null;
  cost: { value: ListingRow['cost']; label: string; note: string | null };
  handoff: Handoff;
  venue: { name: string | null; address: string | null };
  access: { stepFree: Tri; restroom: Tri; note: string | null };
  languages: string[];
  schedule: { kind: 'recurring' | 'dated'; text: string | null; nextStart: string | null };
  reviewedAt: string;
  reviewDueAt: string;
}

function jsonArray(raw: string): string[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function eligibilityLabel(min: number | null, max: number | null): string {
  if (min === null && max === null) return 'Age rules not stated — ask the host';
  if (min !== null && max !== null) return `Ages ${min}–${max}`;
  if (min !== null) return min >= 18 ? `Adults ${min} and over` : `Ages ${min} and over`;
  return `Up to age ${max}`;
}

const COST_LABELS: Record<ListingRow['cost'], string> = {
  free: 'Free',
  paid: 'Fee charged',
  sliding: 'Sliding scale',
  unknown: 'Cost not confirmed — ask the host',
};

/** Only HTTPS URLs that parse cleanly are ever rendered as outbound links. */
export function safeHttpsUrl(raw: string | null): URL | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password) return null;
    return u;
  } catch {
    return null;
  }
}

export function telHref(phone: string): string {
  return phone.replace(/[^0-9+]/g, '');
}

export function buildHandoff(row: Pick<ListingRow, 'application_type' | 'official_url' | 'public_phone' | 'drop_in_note'>): Handoff {
  const url = safeHttpsUrl(row.official_url);
  if (row.application_type === 'website' && url) {
    return { type: 'website', url: url.href, hostname: url.hostname, phone: row.public_phone };
  }
  if (row.application_type === 'drop_in') {
    return { type: 'drop_in', note: row.drop_in_note ?? 'Drop in during the listed times.', phone: row.public_phone };
  }
  if (row.public_phone) {
    return { type: 'phone', phone: row.public_phone, tel: telHref(row.public_phone) };
  }
  return { type: 'none' };
}

export function projectListing(row: ListingRow): PublicListing {
  return {
    publicId: row.public_id,
    slug: row.slug,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    firstVisit: row.first_visit,
    hostName: row.host_name,
    areaSlug: row.area_slug,
    areaLabel: row.area_label,
    timezone: row.timezone,
    categories: jsonArray(row.categories),
    timesOfDay: jsonArray(row.times_of_day),
    eligibility: {
      minAge: row.min_age,
      maxAge: row.max_age,
      note: row.eligibility_note,
      label: eligibilityLabel(row.min_age, row.max_age),
    },
    youthReviewed: row.youth_eligible === 1 && row.youth_check_complete === 1,
    supervision: row.supervision_note,
    companions: row.companions_note,
    cost: { value: row.cost, label: COST_LABELS[row.cost], note: row.cost_note },
    handoff: buildHandoff(row),
    venue: { name: row.venue_name, address: row.public_address },
    access: { stepFree: row.access_step_free, restroom: row.access_restroom, note: row.access_note },
    languages: jsonArray(row.languages),
    schedule: { kind: row.schedule_kind, text: row.recurrence_text, nextStart: row.next_start },
    reviewedAt: row.reviewed_at,
    reviewDueAt: row.review_due_at,
  };
}
