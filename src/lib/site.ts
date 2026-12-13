/**
 * Site identity lives in configuration (master plan section 1, "Site name
 * screening"): Nearkindly is a proposed name pending owner approval.
 */
export const SITE = {
  name: 'Nearkindly',
  initiative: 'Nobody Alone',
  tagline: 'Find activities you can join in your community.',
  /** Local prototype: every record is synthetic. Shown as a site-wide banner. */
  demoMode: true,
} as const;
