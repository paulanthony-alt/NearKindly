import { describe, expect, it } from 'vitest';
import { EXPECTATIONS } from '../../fixtures/demo';
import { parseFilters } from '../../src/lib/directory/filters';
import { getAlternatives, getPublicListing, listEnabledAreas, searchListings } from '../../src/lib/directory/queries';
import { demoDb } from '../helpers/sqlite';

const NOW = new Date('2026-12-13T12:00:00.000Z');
const AREAS = ['northside', 'old-town', 'millbrook', 'eastport'];

function f(qs: string) {
  return parseFilters(new URLSearchParams(qs)).filters;
}

async function allPublicSlugs(db: ReturnType<typeof demoDb>['db'], kind: 'program' | 'volunteer', extra = '', now = NOW) {
  const slugs: string[] = [];
  for (const area of AREAS) {
    const r = await searchListings(db, f(`area=${area}${extra}`), { kind, now });
    slugs.push(...r.items.map((i) => i.slug));
  }
  return slugs.sort();
}

describe('shared public rule (DIR-02)', () => {
  const { db } = demoDb(NOW);

  it('directory results contain exactly the fixtures expected to be public', async () => {
    const expected = EXPECTATIONS.filter((e) => e.public && e.kind === 'program').map((e) => e.slug).sort();
    expect(await allPublicSlugs(db, 'program')).toEqual(expected);
  });

  for (const e of EXPECTATIONS.filter((x) => !x.public)) {
    it(`hides "${e.slug}" from results and detail — ${e.why}`, async () => {
      expect(await allPublicSlugs(db, 'program')).not.toContain(e.slug);
      expect(await getPublicListing(db, e.slug, { now: NOW })).toBeNull();
    });
  }

  it('volunteer roles never appear in program results or program detail', async () => {
    expect(await allPublicSlugs(db, 'program')).not.toContain('park-cleanup-crew');
    expect(await getPublicListing(db, 'park-cleanup-crew', { now: NOW })).toBeNull();
    const expected = EXPECTATIONS.filter((e) => e.public && e.kind === 'volunteer').map((e) => e.slug).sort();
    expect(await allPublicSlugs(db, 'volunteer')).toEqual(expected);
  });

  it('a newer pending revision never replaces the approved public version', async () => {
    const d = await getPublicListing(db, 'conversation-circle', { now: NOW });
    expect(d?.listing.title).toBe('English–Spanish Conversation Circle');
    expect(JSON.stringify(d)).not.toContain('PENDING');
    expect(JSON.stringify(d)).not.toContain('unreviewed');
  });

  it('expiry is enforced at read time: a listing disappears once its review deadline passes', async () => {
    // chess-club is due in 20 days; 21 days later it must be gone with no job having run.
    const later = new Date(NOW.getTime() + 21 * 86_400_000);
    expect(await getPublicListing(db, 'chess-club', { now: NOW })).not.toBeNull();
    expect(await getPublicListing(db, 'chess-club', { now: later })).toBeNull();
    expect(await allPublicSlugs(db, 'program', '', later)).not.toContain('chess-club');
  });

  it('dated listings disappear after their last scheduled session ends', async () => {
    const later = new Date(NOW.getTime() + 10 * 86_400_000);
    expect(await getPublicListing(db, 'morning-walking-group', { now: NOW })).not.toBeNull();
    expect(await getPublicListing(db, 'morning-walking-group', { now: later })).toBeNull();
  });

  it('suspending a listing hides it immediately everywhere', async () => {
    const { raw, db: db2 } = demoDb(NOW);
    expect(await getPublicListing(db2, 'teen-art-studio', { now: NOW })).not.toBeNull();
    raw.exec(`UPDATE listings SET publication_state = 'suspended' WHERE slug = 'teen-art-studio'`);
    expect(await getPublicListing(db2, 'teen-art-studio', { now: NOW })).toBeNull();
    expect(await allPublicSlugs(db2, 'program')).not.toContain('teen-art-studio');
  });

  it('suspending a host hides all of its listings', async () => {
    const { raw, db: db2 } = demoDb(NOW);
    raw.exec(`UPDATE organizations SET identity_review_state = 'suspended' WHERE public_name LIKE 'Riverbend Public Library%'`);
    const remaining = await allPublicSlugs(db2, 'program');
    for (const s of ['teen-art-studio', 'conversation-circle', 'chess-club', 'teen-reading-hour']) {
      expect(remaining).not.toContain(s);
    }
    expect(remaining).toContain('board-game-evening');
  });

  it('disabled areas are not offered and return nothing', async () => {
    expect((await listEnabledAreas(db)).map((a) => a.slug)).toEqual(['northside', 'old-town', 'millbrook']);
    expect((await searchListings(db, f('area=eastport'), { now: NOW })).total).toBe(0);
  });
});

describe('youth results (YTH-01)', () => {
  const { db } = demoDb(NOW);

  it('teen results contain only reviewed youth listings', async () => {
    const expected = EXPECTATIONS.filter((e) => e.public && e.teen && e.kind === 'program').map((e) => e.slug).sort();
    expect(await allPublicSlugs(db, 'program', '&audience=teens')).toEqual(expected);
  });

  it('omits adult-only, unknown-age, incomplete-safeguard and public-source-only fixtures', async () => {
    const teen = await allPublicSlugs(db, 'program', '&audience=teens');
    for (const s of ['adult-pottery-night', 'chess-club', 'board-game-evening', 'teen-reading-hour', 'morning-walking-group']) {
      expect(teen).not.toContain(s);
    }
  });

  it('approved youth results carry supervision and permission information', async () => {
    const r = await searchListings(db, f('area=northside&audience=teens'), { now: NOW });
    for (const item of r.items) {
      expect(item.supervision).toBeTruthy();
      expect(item.eligibility.minAge).not.toBeNull();
    }
  });
});

describe('filters and ordering (DIR-01)', () => {
  const { db } = demoDb(NOW);

  it('strict access filters match only affirmative values and combine with AND', async () => {
    const both = await searchListings(db, f('area=old-town&access=step-free&access=restroom'), { now: NOW });
    expect(both.items.map((i) => i.slug)).toEqual(['conversation-circle']); // board games: restroom "no"
    const stepFree = await searchListings(db, f('area=northside&access=step-free'), { now: NOW });
    expect(stepFree.items.map((i) => i.slug)).not.toContain('chess-club'); // unknown is not "yes"
  });

  it('options within a group combine with OR; groups combine with AND', async () => {
    const r = await searchListings(db, f('area=northside&category=art&category=games'), { now: NOW });
    expect(r.items.map((i) => i.slug).sort()).toEqual(['adult-pottery-night', 'chess-club', 'teen-art-studio']);
    const r2 = await searchListings(db, f('area=northside&category=art&category=games&cost=free'), { now: NOW });
    expect(r2.items.map((i) => i.slug).sort()).toEqual(['chess-club', 'teen-art-studio']);
  });

  it('orders by next confirmed session, then undated by title, then public ID', async () => {
    const r = await searchListings(db, f('area=northside'), { now: NOW });
    // teen-art-studio has a dated session; the rest are recurring with no dates, sorted by title.
    expect(r.items.map((i) => i.title)).toEqual([
      'Teen Art Studio',
      'Adult Pottery Night',
      'Community Chess Club',
      'Teen Reading Hour',
    ]);
  });

  it('the same filters give the same results, and pagination never repeats a record', async () => {
    const { raw, db: db2 } = demoDb(NOW);
    // Add 25 extra approved recurring listings to Northside to force three pages.
    for (let i = 0; i < 25; i++) {
      const id = 1000 + i;
      raw.exec(`INSERT INTO listings (id, public_id, organization_id, slug, kind, publication_state, created_at, updated_at, is_demo)
                VALUES (${id}, 'NK-P${i}', 1, 'paging-${i}', 'program', 'published', '2026-12-01T00:00:00.000Z', '2026-12-01T00:00:00.000Z', 1)`);
      raw.exec(`INSERT INTO listing_revisions (id, listing_id, title, summary, area_id, cost, application_type, public_phone,
                  schedule_kind, review_state, approval_kind, reviewed_at, review_due_at, created_at)
                VALUES (${id}, ${id}, 'Same Title', 's', 1, 'free', 'phone', '555-0199', 'recurring', 'approved',
                  'host_confirmed', '2026-12-01T00:00:00.000Z', '2027-02-01T00:00:00.000Z', '2026-12-01T00:00:00.000Z')`);
      raw.exec(`UPDATE listings SET active_revision_id = ${id} WHERE id = ${id}`);
    }
    const seen: string[] = [];
    const first = await searchListings(db2, f('area=northside'), { now: NOW });
    expect(first.total).toBe(29);
    expect(first.pageCount).toBe(3);
    for (let page = 1; page <= 3; page++) {
      const a = await searchListings(db2, f(`area=northside&page=${page}`), { now: NOW });
      const b = await searchListings(db2, f(`area=northside&page=${page}`), { now: NOW });
      expect(a.items.map((i) => i.publicId)).toEqual(b.items.map((i) => i.publicId));
      seen.push(...a.items.map((i) => i.publicId));
    }
    expect(seen.length).toBe(29);
    expect(new Set(seen).size).toBe(29);
  });
});

describe('volunteer roles (VOL-01)', () => {
  const { db } = demoDb(NOW);

  for (const e of EXPECTATIONS.filter((x) => x.kind === 'volunteer' && !x.public)) {
    it(`cannot publish "${e.slug}" — ${e.why}`, async () => {
      expect(await allPublicSlugs(db, 'volunteer')).not.toContain(e.slug);
      expect(await getPublicListing(db, e.slug, { kind: 'volunteer', now: NOW })).toBeNull();
    });
  }

  it('volunteer detail exposes host, ages, supervision, training, screening and the official application', async () => {
    const d = await getPublicListing(db, 'park-cleanup-crew', { kind: 'volunteer', now: NOW });
    expect(d?.listing.hostName).toBe('Riverbend Parks Department (demo)');
    expect(d?.listing.eligibility.label).toBe('Ages 14 and over');
    expect(d?.listing.supervision).toMatch(/staff supervisor/);
    expect(d?.listing.role?.training).toMatch(/safety briefing/);
    expect(d?.listing.role?.screening).toMatch(/permission form/);
    expect(d?.listing.handoff).toMatchObject({ type: 'website', hostname: 'parks.example.org' });
  });

  it('a program is not served as a volunteer role', async () => {
    expect(await getPublicListing(db, 'teen-art-studio', { kind: 'volunteer', now: NOW })).toBeNull();
  });

  it('teen + weekend volunteer results show only the supervised teen role (T02)', async () => {
    const all = await allPublicSlugs(db, 'volunteer', '&audience=teens&day=weekend');
    expect(all).toEqual(['park-cleanup-crew']);
  });

  it('an unverified website destination hides any listing, not only volunteer roles', async () => {
    const { raw, db: db2 } = demoDb(NOW);
    raw.exec(`UPDATE listing_revisions SET destination_verified = 0 WHERE title = 'Teen Art Studio'`);
    expect(await getPublicListing(db2, 'teen-art-studio', { now: NOW })).toBeNull();
  });

  it('disallowed role settings cannot even be stored', () => {
    const { raw } = demoDb(NOW);
    expect(() => raw.exec(`UPDATE listing_revisions SET role_setting = 'private_home' WHERE id = 1`)).toThrow(/CHECK/);
  });
});

describe('day and language filters (T02, T05)', () => {
  const { db } = demoDb(NOW);

  it('weekend filter matches only weekend listings', async () => {
    const r = await searchListings(db, f('area=northside&day=weekend'), { now: NOW });
    expect(r.items.map((i) => i.slug)).toEqual(['chess-club']);
  });

  it('language filter matches the language of the activity, not sign-up help', async () => {
    const es = await allPublicSlugs(db, 'program', '&language=es');
    expect(es).toEqual(['conversation-circle']);
    // Park cleanup offers Spanish sign-up help but runs in English: not a Spanish match.
    expect(await allPublicSlugs(db, 'volunteer', '&language=es')).toEqual([]);
    const d = await getPublicListing(db, 'park-cleanup-crew', { kind: 'volunteer', now: NOW });
    expect(d?.listing.languages).toEqual(['English']);
    expect(d?.listing.signupLanguages).toEqual(['English', 'Spanish']);
  });
});

describe('alternatives for unavailable listings (T03)', () => {
  const { db } = demoDb(NOW);

  it('suggests current listings in the same area, same category first', async () => {
    const alts = await getAlternatives(db, 'knitting-circle', { now: NOW }); // Northside, art
    expect(alts.length).toBeGreaterThan(0);
    expect(alts.length).toBeLessThanOrEqual(3);
    expect(alts.every((a) => a.areaSlug === 'northside')).toBe(true);
    expect(alts[0]?.categories).toContain('art');
    expect(alts.map((a) => a.slug)).not.toContain('knitting-circle');
  });

  it('never suggests anything for an unknown slug or a disabled area', async () => {
    expect(await getAlternatives(db, 'no-such-listing', { now: NOW })).toEqual([]);
    expect(await getAlternatives(db, 'eastport-garden-club', { now: NOW })).toEqual([]);
  });

  it('alternatives to a youth listing are youth-reviewed only', async () => {
    const { raw, db: db2 } = demoDb(NOW);
    raw.exec(`UPDATE listings SET publication_state = 'suspended' WHERE slug = 'teen-art-studio'`);
    const alts = await getAlternatives(db2, 'teen-art-studio', { now: NOW });
    expect(alts.map((a) => a.slug)).not.toContain('adult-pottery-night');
    expect(alts.every((a) => a.youthReviewed)).toBe(true);
  });
});
