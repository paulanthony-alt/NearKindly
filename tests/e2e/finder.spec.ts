import { expect, test } from '@playwright/test';
import { EXPECTATIONS } from '../../fixtures/demo';

const AREAS = ['northside', 'old-town', 'millbrook'];
const HIDDEN = EXPECTATIONS.filter((e) => !e.public);
const detailPath = (e: (typeof EXPECTATIONS)[number]) => `/${e.kind === 'volunteer' ? 'volunteer' : 'programs'}/${e.slug}`;

test.describe('finder works without JavaScript', () => {
  test('home → choose area → results → detail → official handoff', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Your area').selectOption('northside');
    await page.getByRole('button', { name: 'Find activities' }).click();
    await expect(page).toHaveURL(/\/find\?area=northside$/);
    await expect(page.getByRole('heading', { level: 2, name: /4 activities in Northside/ })).toBeVisible();

    await page.getByRole('link', { name: 'Teen Art Studio' }).click();
    await expect(page).toHaveURL(/\/programs\/teen-art-studio$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Teen Art Studio' })).toBeVisible();

    const handoff = page.getByRole('link', { name: 'Visit the host’s registration page' });
    await expect(handoff).toHaveAttribute('href', 'https://library.example.org/teens/art-studio');
    await expect(handoff).toHaveAttribute('rel', /noreferrer/);
    await expect(handoff).not.toHaveAttribute('target', /.+/); // same tab by default
    await expect(page.getByText('This link goes to library.example.org')).toBeVisible();
  });

  test('filters submit as a normal GET form and Back restores them (Jordan/Maya)', async ({ page }) => {
    await page.goto('/find?area=northside');
    await page.getByText('More filters: language, age group, cost, access').click();
    await page.getByLabel('Teens (13–17)').check();
    await page.getByLabel('Free', { exact: true }).check();
    await page.getByRole('button', { name: 'Show activities' }).click();
    await expect(page).toHaveURL(/area=northside&audience=teens&cost=free/);
    await expect(page.getByRole('heading', { level: 2, name: /1 activity in Northside/ })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Filters applied' })).toContainText('Teens (13–17)');

    const results = page.locator('.results-list');
    await expect(results).toContainText('Teen Art Studio');
    for (const absent of ['Adult Pottery Night', 'Community Chess Club', 'Teen Reading Hour']) {
      await expect(results).not.toContainText(absent);
    }

    await page.getByRole('link', { name: 'Teen Art Studio' }).click();
    await page.goBack();
    await expect(page).toHaveURL(/audience=teens&cost=free/);
    await expect(page.getByLabel('Teens (13–17)')).toBeChecked();
  });

  test('youth detail shows supervision and permission before the external handoff (YTH-01)', async ({ page }) => {
    await page.goto('/programs/teen-art-studio');
    const html = await page.content();
    const supervision = html.indexOf('Supervision and permission');
    const handoff = html.indexOf('https://library.example.org/teens/art-studio');
    expect(supervision).toBeGreaterThan(-1);
    expect(handoff).toBeGreaterThan(supervision);
    await expect(page.getByText('Ages 13–17.')).toBeVisible();
  });

  test('pages ship no scripts', async ({ request }) => {
    for (const path of ['/', '/find?area=northside', '/programs/teen-art-studio', '/about']) {
      const body = await (await request.get(path)).text();
      expect(body, path).not.toMatch(/<script/i);
    }
  });

  test('clear all filters keeps the area', async ({ page }) => {
    await page.goto('/find?area=old-town&category=games&access=restroom');
    await expect(page.getByRole('heading', { level: 2, name: /No activities match/ })).toBeVisible();
    await page.getByRole('link', { name: 'Clear all filters' }).first().click();
    await expect(page).toHaveURL(/\/find\?area=old-town$/);
  });
});

test.describe('expired, suspended and unapproved fixtures never appear (DIR-02)', () => {
  test('absent from every area’s results', async ({ page }) => {
    for (const area of AREAS) {
      await page.goto(`/find?area=${area}`);
      const body = await page.locator('main').innerText();
      for (const h of HIDDEN) {
        expect(body, `${h.slug} in ${area}`).not.toMatch(/fixture/i);
      }
      expect(body).not.toContain('PENDING');
    }
    // Teen view too.
    for (const area of AREAS) {
      for (const base of ['/find', '/volunteer']) {
        await page.goto(`${base}?area=${area}&audience=teens`);
        expect(await page.locator('main').innerText()).not.toMatch(/fixture/i);
        await page.goto(`${base}?area=${area}`);
        expect(await page.locator('main').innerText()).not.toMatch(/fixture/i);
      }
    }
  });

  for (const h of HIDDEN) {
    test(`saved link to "${h.slug}" shows a neutral unavailable page — ${h.why}`, async ({ page }) => {
      const res = await page.goto(detailPath(h));
      expect(res?.status()).toBe(404);
      await expect(page.getByRole('heading', { level: 1, name: 'This listing isn’t available' })).toBeVisible();
      const html = await page.content();
      expect(html).not.toMatch(/fixture/i);
      // No previously approved contact details of the hidden listing itself.
      expect(await page.locator('main h1 ~ *').first().innerText()).not.toMatch(/555-01/);
      expect(html).toContain('noindex');
    });
  }

  test('volunteer roles are not served as program pages', async ({ page }) => {
    const res = await page.goto('/programs/park-cleanup-crew');
    expect(res?.status()).toBe(404);
  });
});

test.describe('recovery paths (DIR-03)', () => {
  test('unsupported area is distinct from an empty result', async ({ page }) => {
    await page.goto('/find?area=eastport');
    await expect(page.getByRole('heading', { level: 2, name: 'We don’t cover that area yet' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Northside (Riverbend demo)' })).toBeVisible();
    await page.goto('/find?area=millbrook&category=reading');
    await expect(page.getByRole('heading', { level: 2, name: /No activities match/ })).toBeVisible();
    await expect(page.getByText('Try removing one filter')).toBeVisible();
  });

  test('stale filter tokens are explained, not silently applied', async ({ page }) => {
    await page.goto('/find?area=northside&category=karaoke');
    await expect(page.getByText(/no longer available and were ignored: Activity type/)).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: /4 activities/ })).toBeVisible();
  });

  test('unknown pages return a real 404', async ({ page }) => {
    const res = await page.goto('/no-such-page');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('link', { name: 'Find activities' }).first()).toBeVisible();
  });
});

test.describe('basic accessibility smoke (ACC-01, partial)', () => {
  test('skip link is the first focusable element and targets main', async ({ page }) => {
    await page.goto('/find?area=northside');
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveText('Skip to main content');
    await expect(focused).toHaveAttribute('href', '#main');
  });

  test('no horizontal scrolling at the current viewport', async ({ page }) => {
    for (const path of ['/', '/find?area=northside', '/programs/teen-art-studio']) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test('every form control has an accessible label and one h1 per page', async ({ page }) => {
    for (const path of ['/', '/find?area=northside', '/programs/morning-walking-group']) {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      const unlabeled = await page.evaluate(() =>
        Array.from(document.querySelectorAll('input, select')).filter((el) => {
          const id = el.id;
          return !el.closest('label') && !(id && document.querySelector(`label[for="${id}"]`));
        }).length,
      );
      expect(unlabeled, path).toBe(0);
    }
  });
});
