-- Nearkindly directory schema, first slice.
-- Master plan section 7 "Schema and invariants". Timestamps are ISO-8601 UTC
-- strings ending in "Z" so that lexical comparison equals time comparison.


CREATE TABLE areas (
  id            INTEGER PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE CHECK (slug GLOB '[a-z0-9]*' AND slug NOT GLOB '*[^a-z0-9-]*'),
  public_label  TEXT NOT NULL,
  region_id     TEXT NOT NULL,
  timezone      TEXT NOT NULL,           -- IANA timezone, e.g. America/Chicago
  enabled       INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
  sort_order    INTEGER NOT NULL DEFAULT 0,
  is_demo       INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1))
);

CREATE TABLE organizations (
  id                     INTEGER PRIMARY KEY,
  public_name            TEXT NOT NULL,
  official_url           TEXT NOT NULL CHECK (official_url LIKE 'https://%'),
  organization_type      TEXT NOT NULL CHECK (organization_type IN
                           ('library', 'recreation', 'aging_services', 'school', 'community_org', 'faith_community', 'other')),
  identity_review_state  TEXT NOT NULL DEFAULT 'pending' CHECK (identity_review_state IN
                           ('pending', 'verified', 'rejected', 'suspended')),
  review_evidence_ref    TEXT,           -- opaque pointer to restricted evidence; never the evidence itself
  active                 INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  is_demo                INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1))
);

CREATE TABLE listings (
  id                  INTEGER PRIMARY KEY,
  public_id           TEXT NOT NULL UNIQUE,  -- opaque, immutable; used for corrections and tie-break ordering
  organization_id     INTEGER NOT NULL REFERENCES organizations(id),
  slug                TEXT NOT NULL UNIQUE CHECK (slug GLOB '[a-z0-9]*' AND slug NOT GLOB '*[^a-z0-9-]*'),
  kind                TEXT NOT NULL CHECK (kind IN ('program', 'volunteer')),
  publication_state   TEXT NOT NULL DEFAULT 'draft' CHECK (publication_state IN
                        ('draft', 'published', 'suspended', 'withdrawn')),
  active_revision_id  INTEGER,
  created_at          TEXT NOT NULL,
  updated_at          TEXT NOT NULL,
  row_version         INTEGER NOT NULL DEFAULT 1,
  is_demo             INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1)),
  -- The active revision must belong to this listing.
  FOREIGN KEY (active_revision_id, id) REFERENCES listing_revisions(id, listing_id)
);

CREATE TABLE listing_revisions (
  id                    INTEGER PRIMARY KEY,
  listing_id            INTEGER NOT NULL REFERENCES listings(id),
  title                 TEXT NOT NULL,
  summary               TEXT NOT NULL,
  first_visit           TEXT,             -- "What to expect on your first visit"
  area_id               INTEGER NOT NULL REFERENCES areas(id),
  categories            TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(categories) AND json_type(categories) = 'array'),
  times_of_day          TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(times_of_day) AND json_type(times_of_day) = 'array'),
  -- Eligibility. NULL min_age means the host has not stated an age rule (unknown).
  min_age               INTEGER CHECK (min_age IS NULL OR min_age BETWEEN 0 AND 120),
  max_age               INTEGER CHECK (max_age IS NULL OR max_age BETWEEN 0 AND 120),
  eligibility_note      TEXT,
  youth_eligible        INTEGER NOT NULL DEFAULT 0 CHECK (youth_eligible IN (0, 1)),
  youth_check_complete  INTEGER NOT NULL DEFAULT 0 CHECK (youth_check_complete IN (0, 1)),
  supervision_note      TEXT,             -- adult supervision / guardian permission, required for youth listings
  companions_note       TEXT,
  cost                  TEXT NOT NULL DEFAULT 'unknown' CHECK (cost IN ('free', 'paid', 'sliding', 'unknown')),
  cost_note             TEXT,
  application_type      TEXT NOT NULL CHECK (application_type IN ('website', 'phone', 'drop_in')),
  official_url          TEXT CHECK (official_url IS NULL OR official_url LIKE 'https://%'),
  public_phone          TEXT,
  drop_in_note          TEXT,
  venue_name            TEXT,
  public_address        TEXT,
  access_step_free      TEXT NOT NULL DEFAULT 'unknown' CHECK (access_step_free IN ('yes', 'no', 'unknown')),
  access_restroom       TEXT NOT NULL DEFAULT 'unknown' CHECK (access_restroom IN ('yes', 'no', 'unknown')),
  access_note           TEXT,
  languages             TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(languages) AND json_type(languages) = 'array'),
  schedule_kind         TEXT NOT NULL CHECK (schedule_kind IN ('recurring', 'dated')),
  recurrence_text       TEXT,             -- plain-language guidance; never used to compute dates
  review_state          TEXT NOT NULL DEFAULT 'pending' CHECK (review_state IN ('pending', 'approved', 'rejected')),
  approval_kind         TEXT CHECK (approval_kind IS NULL OR approval_kind IN ('host_confirmed', 'public_source_checked')),
  reviewed_at           TEXT,
  review_due_at         TEXT,
  created_at            TEXT NOT NULL,
  UNIQUE (id, listing_id),
  CHECK (max_age IS NULL OR min_age IS NULL OR max_age >= min_age),
  CHECK (review_state <> 'approved' OR (reviewed_at IS NOT NULL AND review_due_at IS NOT NULL AND approval_kind IS NOT NULL)),
  CHECK (application_type <> 'website' OR official_url IS NOT NULL),
  CHECK (application_type <> 'phone' OR public_phone IS NOT NULL),
  -- Youth listings need a direct host confirmation (not public-source-only) and a supervision statement.
  CHECK (youth_check_complete = 0 OR (youth_eligible = 1 AND supervision_note IS NOT NULL AND min_age IS NOT NULL))
);

CREATE TABLE occurrences (
  id           INTEGER PRIMARY KEY,
  revision_id  INTEGER NOT NULL REFERENCES listing_revisions(id),
  starts_at    TEXT NOT NULL,
  ends_at      TEXT NOT NULL,
  timezone     TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'cancelled')),
  note         TEXT,
  CHECK (ends_at > starts_at)
);

CREATE INDEX idx_listings_kind_state ON listings (kind, publication_state);
CREATE INDEX idx_listings_org ON listings (organization_id);
CREATE INDEX idx_revisions_listing ON listing_revisions (listing_id);
CREATE INDEX idx_revisions_area ON listing_revisions (area_id);
CREATE INDEX idx_revisions_due ON listing_revisions (review_due_at);
CREATE INDEX idx_occurrences_revision ON occurrences (revision_id, ends_at);
