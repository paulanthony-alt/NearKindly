/**
 * Finder filters. Every value is a controlled token (master plan section 6):
 * no free text, no person identifiers, nothing sensitive in the query string.
 */

export const CATEGORIES = {
  art: 'Art and making',
  conversation: 'Conversation and language',
  games: 'Games',
  movement: 'Walking and movement',
  reading: 'Reading and books',
  service: 'Community service',
} as const;

export const TIMES_OF_DAY = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
} as const;

export const DAY_TYPES = {
  weekday: 'Weekdays',
  weekend: 'Weekends',
} as const;

/** Languages the activity itself runs in. Labels shown in English for now. */
export const LANGUAGES = {
  en: 'English',
  es: 'Spanish',
  zh: 'Chinese',
  vi: 'Vietnamese',
} as const;

export const AUDIENCES = {
  teens: 'Teens (13–17)',
} as const;

export const COSTS = {
  free: 'Free',
} as const;

export const ACCESS_FEATURES = {
  'step-free': 'Step-free entry',
  restroom: 'Accessible restroom',
} as const;

export type Category = keyof typeof CATEGORIES;
export type TimeOfDay = keyof typeof TIMES_OF_DAY;
export type DayType = keyof typeof DAY_TYPES;
export type Language = keyof typeof LANGUAGES;
export type Audience = keyof typeof AUDIENCES;
export type Cost = keyof typeof COSTS;
export type AccessFeature = keyof typeof ACCESS_FEATURES;

export interface Filters {
  area: string | null;
  categories: Category[];
  times: TimeOfDay[];
  days: DayType[];
  languages: Language[];
  audience: Audience | null;
  cost: Cost | null;
  access: AccessFeature[];
  page: number;
}

export interface ParsedFilters {
  filters: Filters;
  /** Human-readable names of parameters whose values were not recognised. */
  rejected: string[];
}

export const PAGE_SIZE = 12;
const MAX_PAGE = 1000;

function isKey<T extends object>(table: T, value: string): value is Extract<keyof T, string> {
  return Object.prototype.hasOwnProperty.call(table, value);
}

function many<T extends object>(params: URLSearchParams, name: string, table: T, label: string, rejected: string[]) {
  const out: Extract<keyof T, string>[] = [];
  for (const raw of params.getAll(name)) {
    if (isKey(table, raw)) {
      if (!out.includes(raw)) out.push(raw);
    } else if (!rejected.includes(label)) {
      rejected.push(label);
    }
  }
  // Canonical order so equivalent URLs give identical queries.
  const order = Object.keys(table);
  return out.sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

function one<T extends object>(params: URLSearchParams, name: string, table: T, label: string, rejected: string[]) {
  const raw = params.get(name);
  if (raw === null || raw === '') return null;
  if (isKey(table, raw)) return raw;
  rejected.push(label);
  return null;
}

const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/;

export function parseFilters(params: URLSearchParams): ParsedFilters {
  const rejected: string[] = [];
  const rawArea = params.get('area');
  let area: string | null = null;
  if (rawArea !== null && rawArea !== '') {
    if (SLUG.test(rawArea)) area = rawArea;
    else rejected.push('Area');
  }
  const rawPage = params.get('page');
  let page = 1;
  if (rawPage !== null && rawPage !== '') {
    const n = Number(rawPage);
    if (Number.isInteger(n) && n >= 1 && n <= MAX_PAGE) page = n;
    else rejected.push('Page');
  }
  return {
    filters: {
      area,
      categories: many(params, 'category', CATEGORIES, 'Activity type', rejected),
      times: many(params, 'time', TIMES_OF_DAY, 'Time of day', rejected),
      days: many(params, 'day', DAY_TYPES, 'Day of the week', rejected),
      languages: many(params, 'language', LANGUAGES, 'Language', rejected),
      audience: one(params, 'audience', AUDIENCES, 'Age group', rejected),
      cost: one(params, 'cost', COSTS, 'Cost', rejected),
      access: many(params, 'access', ACCESS_FEATURES, 'Access features', rejected),
      page,
    },
    rejected,
  };
}

/** Canonical query string for a filter set (used for links, pagination and "clear"). */
export function toSearchParams(f: Partial<Filters>): URLSearchParams {
  const p = new URLSearchParams();
  if (f.area) p.set('area', f.area);
  for (const c of f.categories ?? []) p.append('category', c);
  for (const t of f.times ?? []) p.append('time', t);
  for (const d of f.days ?? []) p.append('day', d);
  for (const l of f.languages ?? []) p.append('language', l);
  if (f.audience) p.set('audience', f.audience);
  if (f.cost) p.set('cost', f.cost);
  for (const a of f.access ?? []) p.append('access', a);
  if (f.page && f.page > 1) p.set('page', String(f.page));
  return p;
}

export function hasRefinements(f: Filters): boolean {
  return f.categories.length > 0 || f.times.length > 0 || f.days.length > 0 || f.languages.length > 0 || f.audience !== null || f.cost !== null || f.access.length > 0;
}

/** Labels for the "applied filters" summary. */
export function describeFilters(f: Filters): string[] {
  const out: string[] = [];
  for (const c of f.categories) out.push(CATEGORIES[c]);
  for (const t of f.times) out.push(TIMES_OF_DAY[t]);
  for (const d of f.days) out.push(DAY_TYPES[d]);
  for (const l of f.languages) out.push(`In ${LANGUAGES[l]}`);
  if (f.audience) out.push(AUDIENCES[f.audience]);
  if (f.cost) out.push(COSTS[f.cost]);
  for (const a of f.access) out.push(ACCESS_FEATURES[a]);
  return out;
}
