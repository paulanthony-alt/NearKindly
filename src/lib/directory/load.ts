/**
 * Page-level loaders. Astro applies a response status only when it is set in
 * the page itself, so pages call these and set the status; components only
 * render what they are given.
 */
import type { SqlDatabase } from '../db/types';
import { parseFilters, type Filters } from './filters';
import type { PublicListing } from './projection';
import {
  findEnabledArea,
  getAlternatives,
  getPublicListing,
  listEnabledAreas,
  searchListings,
  type ListingDetail,
  type ListingKind,
  type PublicArea,
  type SearchResult,
} from './queries';

export interface DirectoryData {
  kind: ListingKind;
  state: 'choose' | 'unsupported' | 'results' | 'outage';
  filters: Filters;
  rejected: string[];
  areas: PublicArea[];
  area: PublicArea | null;
  result: SearchResult | null;
  status: number;
}

export async function loadDirectory(getDb: () => SqlDatabase, url: URL, kind: ListingKind): Promise<DirectoryData> {
  const { filters, rejected } = parseFilters(url.searchParams);
  const data: DirectoryData = { kind, state: 'choose', filters, rejected, areas: [], area: null, result: null, status: 200 };
  try {
    const db = getDb();
    data.areas = await listEnabledAreas(db);
    if (filters.area) {
      data.area = await findEnabledArea(db, filters.area);
      if (data.area) {
        data.result = await searchListings(db, filters, { kind });
        data.state = 'results';
      } else {
        data.state = 'unsupported';
      }
    } else if (url.searchParams.has('area') && rejected.includes('Area')) {
      data.state = 'unsupported';
    }
  } catch {
    data.state = 'outage';
    data.status = 503;
  }
  return data;
}

export interface DetailData {
  kind: ListingKind;
  detail: ListingDetail | null;
  alternatives: PublicListing[];
  outage: boolean;
  status: number;
}

const SLUG = /^[a-z0-9][a-z0-9-]{0,99}$/;

export async function loadDetail(getDb: () => SqlDatabase, slug: string, kind: ListingKind): Promise<DetailData> {
  try {
    const db = getDb();
    const valid = SLUG.test(slug);
    // Unknown and non-public listings get the same neutral page (DIR-02).
    const detail = valid ? await getPublicListing(db, slug, { kind }) : null;
    const alternatives = !detail && valid ? await getAlternatives(db, slug, { kind }) : [];
    return { kind, detail, alternatives, outage: false, status: detail ? 200 : 404 };
  } catch {
    return { kind, detail: null, alternatives: [], outage: true, status: 503 };
  }
}
