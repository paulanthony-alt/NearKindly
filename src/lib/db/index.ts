import { env } from 'cloudflare:workers';
import type { SqlDatabase } from './types';

/** The bound D1 database (local-only in this slice; see cloudflare.config.ts). */
export function getDb(): SqlDatabase {
  return (env as unknown as { DB: SqlDatabase }).DB;
}
