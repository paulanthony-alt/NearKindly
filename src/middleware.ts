import { defineMiddleware } from 'astro:middleware';

/**
 * Security and privacy headers (master plan section 7). Pages ship no
 * JavaScript, so production CSP forbids scripts entirely. Directory responses
 * depend on publication state, so they are never cached.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const h = response.headers;
  h.set('Referrer-Policy', 'no-referrer');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('X-Frame-Options', 'DENY');
  h.set('Permissions-Policy', 'geolocation=(), camera=(), microphone=(), interest-cohort=()');
  h.set('Cache-Control', 'no-store');
  if (import.meta.env.PROD) {
    h.set(
      'Content-Security-Policy',
      "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    );
  }
  return response;
});
