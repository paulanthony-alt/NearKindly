/**
 * The subset of the Cloudflare D1 API this application uses. Keeping it narrow
 * lets unit tests run the same SQL against node:sqlite, and keeps a later
 * substitution of another SQLite-backed host (master plan section 7) cheap.
 */
export interface SqlStatement {
  bind(...values: unknown[]): SqlStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}

export interface SqlDatabase {
  prepare(query: string): SqlStatement;
}
