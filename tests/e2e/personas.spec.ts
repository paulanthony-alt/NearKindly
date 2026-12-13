/**
 * Persona scripts T01–T10 from master plan section 11, automated where the
 * slice has the features they need. Each test is one script. Parts that need
 * features not built yet are separate tests, so a blocked part never hides a
 * passing one. These automate the observable behaviour only. They do not
 * replace sessions with real people or real assistive technology.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function noHorizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth <= 0);
}

// ---------------------------------------------------------------- T01 Maya
test.describe('T01 Maya, 15: free teen art group on a 360px phone', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('finds the teen art group; adult-only and unknown-age clubs stay absent', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Your area').selectOption('northside');
    await page.getByRole('button', { name: 'Find activities' }).click();
    await page.getByText('More filters: age group, cost, access').click();
    await page.getByLabel('Art and making').check();
    await page.getByLabel('Teens (13–17)').check();
    await page.getByLabel('Free', { exact: true }).check();
    await page.getByRole('button', { name: 'Show activities' }).click();

    const results = page.locator('.results-list');
    await expect(results.locator('li')).toHaveCount(1);
    await expect(results).toContainText('Teen Art Studio');
    await expect(results).not.toContainText('Adult Pottery Night'); // adult-only
    await expect(results).not.toContainText('Community Chess Club'); // unknown age

    await page.getByRole('link', { name: 'Teen Art Studio' }).click();
    // She can read back: who runs it, eligibility, supervision, permission, how to join.
    await expect(page.getByText('Run by Riverbend Public Library (demo)', { exact: true })).toBeVisible();
    await expect(page.getByText('Ages 13–17.')).toBeVisible();
    await expect(page.getByText(/supervise every session/)).toBeVisible();
    await expect(page.getByText(/one-time permission form/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Visit the host’s registration page' })).toBeVisible();
    expect(await noHorizontalOverflow(page)).toBe(true);
  });
});

// ---------------------------------------------------------------- T02 Jordan
test.describe('T02 Jordan, 17: supervised weekend teen volunteer role', () => {
  test('filter state survives opening a listing and pressing Back, with no account or age entry', async ({ page }) => {
    await page.goto('/find?area=northside&audience=teens');
    await page.getByRole('link', { name: 'Teen Art Studio' }).click();
    await page.goBack();
    await expect(page.getByLabel('Teens (13–17)')).toBeChecked();
    expect(await page.locator('input[type="date"], input[name*="birth" i], input[name*="age" i]').count()).toBe(0);
  });

  test.fixme('BLOCKED: volunteer view (/volunteer) with a teen-eligible weekend role', async ({ page }) => {
    // Needs the volunteer directory (master plan section 4) and a youth-eligible role fixture.
    const res = await page.goto('/volunteer?area=northside&audience=teens');
    expect(res?.status()).toBe(200);
  });
});

// ---------------------------------------------------------------- T03 Evelyn
test.describe('T03 Evelyn, 76: morning group by phone, tablet with large text', () => {
  // JS on in the test browser only so the test can inject a 200% text-size style;
  // the site itself ships no scripts.
  test.use({ viewport: { width: 820, height: 1180 }, javaScriptEnabled: true, bypassCSP: true });

  test('finds a morning phone-registration option; the number survives large text and print', async ({ page }) => {
    await page.goto('/find?area=millbrook&time=morning');
    await page.addStyleTag({ content: 'html{font-size:212.5% !important}' }); // ~200% text
    expect(await noHorizontalOverflow(page)).toBe(true);
    await page.getByRole('link', { name: 'Morning Walking Group' }).click();
    await page.addStyleTag({ content: 'html{font-size:212.5% !important}' });
    expect(await noHorizontalOverflow(page)).toBe(true);

    // No email registration: the host expects a call, and says so in plain text.
    await expect(page.getByRole('link', { name: 'Call Millbrook Senior Center (demo)' })).toBeVisible();
    await expect(page.getByText('Phone: 555-0123')).toBeVisible();
    await expect(page.getByText(/Meet at the senior center front door/)).toBeVisible();
    await expect(page.getByText(/In bad weather the group walks laps in the gym/)).toBeVisible();

    await page.emulateMedia({ media: 'print' });
    await expect(page.getByText('Phone: 555-0123')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  });

  test('an expired listing shows a neutral page with a route back to current activities', async ({ page }) => {
    await page.goto('/programs/knitting-circle');
    await expect(page.getByRole('heading', { name: 'This listing isn’t available' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse current activities' })).toBeVisible();
  });

  test.fixme('GAP: an expired or full listing offers an equivalent alternative', async ({ page }) => {
    // Plan section 3: "equivalent alternatives are offered where available". Needs an
    // operator-mapped alternative or a same-area/same-category suggestion that still
    // passes the shared rule.
    await page.goto('/programs/knitting-circle');
    await expect(page.getByRole('heading', { name: /similar activities/i })).toBeVisible();
  });
});

// ---------------------------------------------------------------- T04 Samira
test.describe('T04 Samira, 39: caregiver comparing and printing', () => {
  test('finds the companion policy and prints a clean page with only public host contact', async ({ page }) => {
    await page.goto('/programs/morning-walking-group');
    await expect(page.getByText('Companions and caregivers are welcome to walk along.')).toBeVisible();
    await expect(page.getByText(/Accessible restroom/)).toBeVisible();
    await expect(page.getByText('Not confirmed — ask the host')).toBeVisible();

    await page.emulateMedia({ media: 'print' });
    const printed = await page.locator('body').innerText();
    expect(printed).toContain('555-0123');
    expect(printed).toContain('Details checked');
    expect(printed).not.toMatch(/@/); // no email addresses at all
    await expect(page.locator('form')).toHaveCount(0);
  });

  test('can compare two listings side by side in two tabs', async ({ context }) => {
    const a = await context.newPage();
    const b = await context.newPage();
    await a.goto('/programs/morning-walking-group');
    await b.goto('/programs/conversation-circle');
    await expect(a.getByRole('heading', { level: 1 })).toHaveText('Morning Walking Group');
    await expect(b.getByRole('heading', { level: 1 })).toHaveText('English–Spanish Conversation Circle');
  });

  test.fixme('GAP: transport notes distinguish a confirmed bus stop from an unverified note', async ({ page }) => {
    // Schema has no transport fields yet (plan section 4 lists "transport notes").
    await page.goto('/programs/morning-walking-group');
    await expect(page.getByText(/Transport/)).toBeVisible();
  });
});

// ---------------------------------------------------------------- T05 Luis
test.describe('T05 Luis, 28: Spanish-welcome group on slow prepaid data', () => {
  test('pages stay small and usable on a slow connection with scripts off', async ({ page, context }) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8,
    }); // ~400 kbit/s, 400ms latency
    let bytes = 0;
    page.on('response', async (r) => { try { bytes += (await r.body()).length; } catch {} });
    const t0 = Date.now();
    await page.goto('/find?area=old-town&category=conversation');
    await page.getByRole('link', { name: 'English–Spanish Conversation Circle' }).click();
    const elapsed = Date.now() - t0;
    await expect(page.getByText('English, Spanish')).toBeVisible();
    expect(bytes).toBeLessThan(150 * 1024); // plan section 5 budget, both pages together
    expect(elapsed).toBeLessThan(5000);
  });

  test.fixme('GAP: filter by language offered, and show sign-up language separately', async ({ page }) => {
    // Needs a language filter and a separate "sign-up help available in" field (plan section 3).
    await page.goto('/find?area=old-town&language=es');
    await expect(page.getByText(/Sign-up help/)).toBeVisible();
  });
});

// ---------------------------------------------------------------- T06 Devin
test.describe('T06 Devin, 34: keyboard and screen reader user (automated proxy)', () => {
  test('landmarks, headings and a keyboard-only route from filters to the handoff', async ({ page }) => {
    await page.goto('/find?area=northside');
    await expect(page.getByRole('banner')).toHaveCount(1);
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('contentinfo')).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(1);

    // Keyboard only: tick "Games", submit with Enter, open the first result, reach the handoff.
    await page.getByLabel('Games').focus();
    await page.keyboard.press('Space');
    await page.getByRole('button', { name: 'Show activities' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/category=games/);
    await expect(page.getByRole('heading', { level: 2, name: /1 activity in Northside/ })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Filters applied' })).toContainText('Games');

    await page.getByRole('link', { name: 'Community Chess Club' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Community Chess Club');
    // Tab until the call link is focused; it must be reachable.
    let reached = false;
    for (let i = 0; i < 25 && !reached; i++) {
      await page.keyboard.press('Tab');
      reached = (await page.evaluate(() => document.activeElement?.textContent ?? '')).includes('Call Riverbend Public Library');
    }
    expect(reached).toBe(true);
  });

  test.fixme('BLOCKED: form with several field errors, error summary links reach each field', async () => {
    // Needs the organization submission or report form (later increment).
  });

  test.fixme('MANUAL: NVDA + Firefox and VoiceOver on iOS walkthrough by a person', async () => {
    // Cannot be automated faithfully. Record date, setup and result in docs/traceability.md.
  });
});

// ---------------------------------------------------------------- T07 Nia
test.describe('T07 Nia, 45: evening, step-free entry and accessible restroom', () => {
  test('only affirmative matches; relaxing one filter keeps the others and shows honest labels', async ({ page }) => {
    await page.goto('/find?area=old-town&time=evening&access=step-free&access=restroom');
    const results = page.locator('.results-list');
    await expect(results.locator('li')).toHaveCount(1);
    await expect(results).toContainText('English–Spanish Conversation Circle');

    // Relax the restroom filter; the evening and step-free filters stay.
    await page.getByLabel('Accessible restroom').uncheck();
    await page.getByRole('button', { name: 'Show activities' }).click();
    await expect(page).toHaveURL(/time=evening&access=step-free$/);
    await expect(results).toContainText('Board Game Evening');
    await page.getByRole('link', { name: 'Board Game Evening' }).click();
    await expect(page.getByText('No (host-reported)')).toBeVisible();
    await expect(page.getByText(/out of service until repairs/)).toBeVisible();

    // A listing with an unknown feature says so plainly.
    await page.goto('/programs/morning-walking-group');
    await expect(page.getByText('Not confirmed — ask the host')).toBeVisible();
  });

  test.describe(() => {
  test.use({ javaScriptEnabled: true, bypassCSP: true }); // for the injected text-size style only
  test('status text stays legible under forced colors and 200% text', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto('/programs/board-game-evening');
    await page.addStyleTag({ content: 'html{font-size:212.5% !important}' });
    await expect(page.getByText('No (host-reported)')).toBeVisible();
    await expect(page.getByText('Yes (host-reported)')).toBeVisible();
    expect(await noHorizontalOverflow(page)).toBe(true);
  });
  });
});

// ---------------------------------------------------------------- T08–T10
test.describe('T08–T10: operator and reporting scripts', () => {
  test.fixme('BLOCKED T08 Pat and Claire: duplicate submission, stale concurrent approval, suspension', async () => {
    // Needs submission form, review queue and approval actions (next increment).
  });
  test.fixme('BLOCKED T09 operator incident: youth safety report, role restriction, restore and replay', async () => {
    // Needs report form, operator access control and backup/restore drill.
  });
  test.fixme('BLOCKED T10 reporting owner: missing, corrected, suppressed and zero aggregates', async () => {
    // Needs the impact reporting tables and public methods page.
  });
});

// ---------------------------------------------------------------- Automated WCAG scan
test.describe('Automated WCAG 2.2 AA scan (axe-core) on persona routes', () => {
  test.use({ javaScriptEnabled: true }); // axe runs in the page; the site itself ships no scripts

  for (const path of ['/', '/find?area=northside', '/find?area=old-town&time=evening&access=step-free', '/programs/teen-art-studio', '/programs/morning-walking-group', '/programs/knitting-circle', '/about']) {
    test(`no axe violations: ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s) — ${v.help}`);
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }
});
