import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { SqlDatabase, SqlStatement } from '../../src/lib/db/types';
import { buildDemoSql } from '../../fixtures/demo';

const MIGRATIONS = join(import.meta.dirname, '..', '..', 'migrations');

/** Wraps node:sqlite in the D1-shaped interface the app uses. */
export function wrap(raw: DatabaseSync): SqlDatabase {
  return {
    prepare(query: string): SqlStatement {
      const make = (values: unknown[]): SqlStatement => ({
        bind: (...v: unknown[]) => make(v),
        async all<T>() {
          const stmt = raw.prepare(query);
          return { results: stmt.all(...(values as never[])) as T[] };
        },
        async first<T>() {
          const stmt = raw.prepare(query);
          return (stmt.get(...(values as never[])) as T | undefined) ?? null;
        },
      });
      return make([]);
    },
  };
}

export function migrate(raw: DatabaseSync): void {
  for (const file of readdirSync(MIGRATIONS).filter((f) => f.endsWith('.sql')).sort()) {
    raw.exec(readFileSync(join(MIGRATIONS, file), 'utf8'));
  }
}

/** Fresh in-memory database with migrations and demo fixtures stamped at `now`. */
export function demoDb(now: Date): { raw: DatabaseSync; db: SqlDatabase } {
  const raw = new DatabaseSync(':memory:');
  raw.exec('PRAGMA foreign_keys = ON;');
  migrate(raw);
  for (const stmt of buildDemoSql(now)) raw.exec(stmt);
  return { raw, db: wrap(raw) };
}
