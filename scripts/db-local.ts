/**
 * Local-only database tooling. Usage:
 *   node scripts/db-local.ts migrate   apply migrations to the local D1 state
 *   node scripts/db-local.ts seed      replace all rows with synthetic demo fixtures
 *   node scripts/db-local.ts reset     delete local state, migrate, seed
 *
 * Safety: this script never passes --remote, refuses to run if the Wrangler
 * config names anything but the local placeholder database, and writes only
 * synthetic fixtures (is_demo = 1).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDemoSql } from '../fixtures/demo.ts';

const ROOT = join(import.meta.dirname, '..');
const CONFIG = join(ROOT, 'config', 'wrangler.local.jsonc');
const STATE = join(ROOT, '.cloudflare', 'state');
const PLACEHOLDER_ID = '00000000-0000-4000-8000-00000000d1d1';

function guard(): void {
  const text = readFileSync(CONFIG, 'utf8');
  if (!text.includes(PLACEHOLDER_ID) || (text.match(/"database_id"/g) ?? []).length !== 1) {
    throw new Error('Refusing to run: config/wrangler.local.jsonc must reference only the local placeholder database.');
  }
  if (process.argv.includes('--remote')) throw new Error('Refusing to run: this script is local-only.');
}

function wrangler(args: string[]): void {
  execFileSync('npx', ['wrangler', ...args, '--local', '-c', CONFIG, '--persist-to', STATE], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' },
  });
}

function migrate(): void {
  wrangler(['d1', 'migrations', 'apply', 'DB']);
}

function seed(): void {
  const tables = ['occurrences', 'listing_revisions', 'listings', 'organizations', 'areas'];
  // Break the listing → revision reference first, then clear child-to-parent.
  const sql = [
    'UPDATE listings SET active_revision_id = NULL;',
    ...tables.map((t) => `DELETE FROM ${t};`),
    ...buildDemoSql(new Date()),
  ].join('\n');
  mkdirSync(join(ROOT, '.cloudflare'), { recursive: true });
  const file = join(ROOT, '.cloudflare', 'demo-seed.sql');
  writeFileSync(file, sql);
  wrangler(['d1', 'execute', 'DB', '--file', file, '--yes']);
}

guard();
const cmd = process.argv[2];
if (cmd === 'migrate') migrate();
else if (cmd === 'seed') seed();
else if (cmd === 'reset') {
  rmSync(STATE, { recursive: true, force: true });
  migrate();
  seed();
} else {
  console.error('Usage: node scripts/db-local.ts <migrate|seed|reset>');
  process.exit(2);
}
