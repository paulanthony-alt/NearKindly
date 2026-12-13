-- Volunteer roles and persona-test gaps (T02–T05). Additive only.

-- Outbound destinations are reviewed separately from the listing text
-- (master plan section 7: "approved official destinations after review").
ALTER TABLE listing_revisions ADD COLUMN destination_verified INTEGER NOT NULL DEFAULT 0
  CHECK (destination_verified IN (0, 1));

-- Weekday / weekend filter (T02 Jordan).
ALTER TABLE listing_revisions ADD COLUMN day_types TEXT NOT NULL DEFAULT '[]'
  CHECK (json_valid(day_types) AND json_type(day_types) = 'array');

-- Languages are stored as controlled codes (en, es, ...). Sign-up help is a
-- separate fact from the language the activity runs in (T05 Luis).
ALTER TABLE listing_revisions ADD COLUMN signup_languages TEXT NOT NULL DEFAULT '[]'
  CHECK (json_valid(signup_languages) AND json_type(signup_languages) = 'array');
UPDATE listing_revisions
  SET languages = replace(replace(languages, '"English"', '"en"'), '"Spanish"', '"es"');

-- Getting there, with an explicit confirmation status (T04 Samira).
ALTER TABLE listing_revisions ADD COLUMN transport_note TEXT;
ALTER TABLE listing_revisions ADD COLUMN transport_status TEXT
  CHECK (transport_status IS NULL OR transport_status IN ('host_confirmed', 'unverified'));

-- Volunteer roles (master plan section 4). Only group and remote settings
-- exist: private-home visits, informal rides, personal financial duties and
-- unsupervised one-to-one roles have no value and cannot be stored.
ALTER TABLE listing_revisions ADD COLUMN role_setting TEXT
  CHECK (role_setting IS NULL OR role_setting IN ('onsite_group', 'outdoor_group', 'remote', 'event_group'));
ALTER TABLE listing_revisions ADD COLUMN time_commitment TEXT;
ALTER TABLE listing_revisions ADD COLUMN training_note TEXT;
ALTER TABLE listing_revisions ADD COLUMN screening_note TEXT;
