/** Minimal typing for the Workers runtime module used by src/lib/db/index.ts. */
declare module 'cloudflare:workers' {
  export const env: Record<string, unknown>;
}
