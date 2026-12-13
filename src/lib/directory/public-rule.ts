/**
 * THE shared public eligibility rule (master plan section 7, CLAUDE.md
 * "Enforce publication, expiry and suspension through a shared rule").
 *
 * Every public read — directory results, detail pages, and any later sitemap,
 * print view or data endpoint — must build its WHERE clause from
 * `publicListingRule`. Do not re-implement any part of it elsewhere.
 *
 * A listing is public only when ALL of the following hold at `now`:
 *   1. its area is enabled;
 *   2. its host organization is active and its identity is verified;
 *   3. the listing is in the `published` state (not draft/suspended/withdrawn);
 *   4. it has an active revision, that revision belongs to it, and the
 *      revision is approved;
 *   5. the revision's review deadline is still in the future (expiry is
 *      enforced at read time, so it works even if no background job runs);
 *   6. its schedule still applies: recurring guidance, or at least one
 *      scheduled dated occurrence that has not ended;
 *   7. a website handoff points to a destination a reviewer has verified;
 *   8. a volunteer role has an allowed role setting, a supervision statement
 *      and a host-owned application (website or phone), per VOL-01.
 *
 * Expected table aliases: l = listings, r = listing_revisions,
 * o = organizations, a = areas. `nowParam` is the SQL placeholder bound to the
 * current instant as an ISO-8601 UTC string.
 */
export function publicListingRule(nowParam: string): string {
  return `(
    a.enabled = 1
    AND o.active = 1
    AND o.identity_review_state = 'verified'
    AND l.publication_state = 'published'
    AND l.active_revision_id IS NOT NULL
    AND r.id = l.active_revision_id
    AND r.listing_id = l.id
    AND r.review_state = 'approved'
    AND r.review_due_at > ${nowParam}
    AND (
      r.schedule_kind = 'recurring'
      OR EXISTS (
        SELECT 1 FROM occurrences oc
        WHERE oc.revision_id = r.id AND oc.status = 'scheduled' AND oc.ends_at > ${nowParam}
      )
    )
    AND (r.application_type <> 'website' OR r.destination_verified = 1)
    AND (
      l.kind <> 'volunteer'
      OR (
        r.role_setting IS NOT NULL
        AND r.supervision_note IS NOT NULL
        AND r.application_type IN ('website', 'phone')
      )
    )
  )`;
}

/**
 * Youth eligibility (master plan sections 6 and 7, YTH-01). Applied on top of
 * the public rule for any youth-facing result or recommendation. Excludes
 * adult-only listings, listings with no stated age rule, listings without a
 * completed youth safeguards check, and public-source-only approvals.
 */
export const YOUTH_RULE = `(
  r.youth_eligible = 1
  AND r.youth_check_complete = 1
  AND r.approval_kind = 'host_confirmed'
  AND r.supervision_note IS NOT NULL
  AND r.min_age IS NOT NULL
  AND r.min_age <= 17
  AND (r.max_age IS NULL OR r.max_age >= 13)
)`;

/** The joins every public query uses with `publicListingRule`. */
export const PUBLIC_FROM = `
  FROM listings l
  JOIN listing_revisions r ON r.id = l.active_revision_id AND r.listing_id = l.id
  JOIN organizations o ON o.id = l.organization_id
  JOIN areas a ON a.id = r.area_id
`;
