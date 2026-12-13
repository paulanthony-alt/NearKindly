import { describe, expect, it } from 'vitest';
import { parseFilters, toSearchParams } from '../../src/lib/directory/filters';
import { buildHandoff, safeHttpsUrl } from '../../src/lib/directory/projection';

describe('parseFilters', () => {
  it('accepts known tokens and canonicalises order', () => {
    const { filters, rejected } = parseFilters(
      new URLSearchParams('area=northside&category=games&category=art&category=art&access=restroom&access=step-free'),
    );
    expect(rejected).toEqual([]);
    expect(filters.categories).toEqual(['art', 'games']);
    expect(filters.access).toEqual(['step-free', 'restroom']);
    expect(toSearchParams(filters).toString()).toBe('area=northside&category=art&category=games&access=step-free&access=restroom');
  });

  it('reports stale or unknown tokens instead of guessing', () => {
    const { filters, rejected } = parseFilters(new URLSearchParams('area=Bad Area!&category=karaoke&audience=kids&page=-3'));
    expect(filters.area).toBeNull();
    expect(filters.categories).toEqual([]);
    expect(filters.audience).toBeNull();
    expect(filters.page).toBe(1);
    expect(rejected).toEqual(['Area', 'Page', 'Activity type', 'Age group']);
  });
});

describe('handoff', () => {
  it('only renders HTTPS links without credentials', () => {
    expect(safeHttpsUrl('http://example.org/')).toBeNull();
    expect(safeHttpsUrl('javascript:alert(1)')).toBeNull();
    expect(safeHttpsUrl('https://user:pw@example.org/')).toBeNull();
    expect(safeHttpsUrl('https://library.example.org/x')?.hostname).toBe('library.example.org');
  });

  it('falls back to the phone when a website link is unusable', () => {
    expect(
      buildHandoff({ application_type: 'website', official_url: 'http://insecure.example.org', public_phone: '555-0100', drop_in_note: null }),
    ).toEqual({ type: 'phone', phone: '555-0100', tel: '5550100' });
  });
});
