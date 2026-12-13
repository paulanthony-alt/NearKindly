/**
 * Synthetic demo fixtures. Everything here is fictional:
 * - organizations and places are invented ("Riverbend" is a made-up region);
 * - web destinations use reserved example domains (RFC 2606: example.org/.com);
 * - phone numbers use the 555-0100–0199 range reserved for fictional use.
 * Every row is stamped is_demo = 1. Dates are computed relative to `now` so the
 * fixtures (and tests) never rot.
 *
 * Self-contained on purpose: no imports, so `node fixtures/...` and Vitest can
 * both load it.
 */

type V = string | number | null;

function q(v: V): string {
  if (v === null) return 'NULL';
  if (typeof v === 'number') return String(v);
  return `'${v.replaceAll("'", "''")}'`;
}

function iso(d: Date): string {
  return d.toISOString().replace(/\.\d{3}Z$/, '.000Z');
}

const DAY = 86_400_000;

/** A UTC instant `days` from `now`, at the given UTC hour. */
function at(now: Date, days: number, utcHour: number, minutes = 0): Date {
  const d = new Date(now.getTime() + days * DAY);
  d.setUTCHours(utcHour, minutes, 0, 0);
  return d;
}

export interface FixtureExpectation {
  slug: string;
  kind: 'program' | 'volunteer';
  /** Should it appear on public paths? */
  public: boolean;
  /** Should it appear in teen results? (only meaningful when public) */
  teen?: boolean;
  why: string;
}

/** Ground truth used by the tests. Keep in sync with the rows below. */
export const EXPECTATIONS: FixtureExpectation[] = [
  { slug: 'teen-art-studio', kind: 'program', public: true, teen: true, why: 'approved youth listing with completed host-confirmed check' },
  { slug: 'morning-walking-group', kind: 'program', public: true, teen: false, why: 'approved adult listing with future dated sessions' },
  { slug: 'conversation-circle', kind: 'program', public: true, teen: false, why: 'approved; has a newer PENDING revision that must stay hidden' },
  { slug: 'board-game-evening', kind: 'program', public: true, teen: false, why: 'age 13+ but youth safeguards check incomplete' },
  { slug: 'adult-pottery-night', kind: 'program', public: true, teen: false, why: 'adult-only' },
  { slug: 'chess-club', kind: 'program', public: true, teen: false, why: 'age rule unknown' },
  { slug: 'teen-reading-hour', kind: 'program', public: true, teen: false, why: 'youth flags set but approval is public-source-only, not host-confirmed' },
  { slug: 'park-cleanup-crew', kind: 'volunteer', public: true, teen: true, why: 'teen-eligible supervised weekend role; never in program results' },
  { slug: 'library-tech-helpers', kind: 'volunteer', public: true, teen: false, why: 'adult-only volunteer role' },
  { slug: 'food-pantry-sorting', kind: 'volunteer', public: true, teen: false, why: 'volunteer role with unknown age rule' },
  { slug: 'home-visit-companions', kind: 'volunteer', public: false, why: 'VOL-01: role type not allowed (private-home visits)' },
  { slug: 'festival-greeters', kind: 'volunteer', public: false, why: 'VOL-01: application destination not verified' },
  { slug: 'trail-crew', kind: 'volunteer', public: false, why: 'VOL-01: no supervision statement' },
  { slug: 'knitting-circle', kind: 'program', public: false, why: 'EXPIRED: review deadline has passed' },
  { slug: 'model-train-club', kind: 'program', public: false, why: 'SUSPENDED listing' },
  { slug: 'book-swap', kind: 'program', public: false, why: 'UNAPPROVED: active revision still pending review' },
  { slug: 'draft-garden-talk', kind: 'program', public: false, why: 'UNAPPROVED: published state but no active revision' },
  { slug: 'social-mixer', kind: 'program', public: false, why: 'host identity not verified' },
  { slug: 'craft-hour', kind: 'program', public: false, why: 'host organization suspended' },
  { slug: 'holiday-card-workshop', kind: 'program', public: false, why: 'one-off whose final session has ended' },
  { slug: 'lantern-walk', kind: 'program', public: false, why: 'dated listing whose only future session is cancelled' },
  { slug: 'eastport-garden-club', kind: 'program', public: false, why: 'area not enabled' },
];

interface Rev {
  title: string;
  summary: string;
  first_visit?: string | null;
  area: string;
  categories: string[];
  times: string[];
  min_age: number | null;
  max_age?: number | null;
  eligibility_note?: string | null;
  youth_eligible?: 0 | 1;
  youth_check_complete?: 0 | 1;
  supervision_note?: string | null;
  companions_note?: string | null;
  cost: 'free' | 'paid' | 'sliding' | 'unknown';
  cost_note?: string | null;
  application_type: 'website' | 'phone' | 'drop_in';
  official_url?: string | null;
  public_phone?: string | null;
  drop_in_note?: string | null;
  venue_name: string;
  public_address: string;
  access_step_free: 'yes' | 'no' | 'unknown';
  access_restroom: 'yes' | 'no' | 'unknown';
  access_note?: string | null;
  languages: string[];
  schedule_kind: 'recurring' | 'dated';
  recurrence_text?: string | null;
  review_state: 'pending' | 'approved' | 'rejected';
  approval_kind?: 'host_confirmed' | 'public_source_checked' | null;
  /** Days from now; negative = already past. */
  due_in_days: number;
  destination_verified?: 0 | 1; // default 1
  days?: ('weekday' | 'weekend')[];
  signup_languages?: string[];
  transport_note?: string | null;
  transport_status?: 'host_confirmed' | 'unverified' | null;
  role_setting?: 'onsite_group' | 'outdoor_group' | 'remote' | 'event_group' | null;
  time_commitment?: string | null;
  training_note?: string | null;
  screening_note?: string | null;
  occurrences?: { days: number; hour: number; minutes?: number; status?: 'scheduled' | 'cancelled'; note?: string }[];
}

interface Lst {
  public_id: string;
  slug: string;
  org: string;
  kind: 'program' | 'volunteer';
  state: 'draft' | 'published' | 'suspended' | 'withdrawn';
  active: Rev | null;
  pending?: Rev; // a newer, not-yet-approved revision
}

const TZ = 'America/Chicago';

const AREAS = [
  { slug: 'northside', label: 'Northside (Riverbend demo)', enabled: 1, sort: 1 },
  { slug: 'old-town', label: 'Old Town (Riverbend demo)', enabled: 1, sort: 2 },
  { slug: 'millbrook', label: 'Millbrook (Riverbend demo)', enabled: 1, sort: 3 },
  { slug: 'eastport', label: 'Eastport (not yet served)', enabled: 0, sort: 4 },
];

const ORGS = [
  { key: 'library', name: 'Riverbend Public Library (demo)', url: 'https://library.example.org/', type: 'library', state: 'verified', active: 1 },
  { key: 'rec', name: 'Old Town Recreation Center (demo)', url: 'https://recreation.example.org/', type: 'recreation', state: 'verified', active: 1 },
  { key: 'senior', name: 'Millbrook Senior Center (demo)', url: 'https://seniors.example.org/', type: 'aging_services', state: 'verified', active: 1 },
  { key: 'parks', name: 'Riverbend Parks Department (demo)', url: 'https://parks.example.org/', type: 'recreation', state: 'verified', active: 1 },
  { key: 'unverified', name: 'Sunny Social Club (demo, unverified)', url: 'https://sunny.example.com/', type: 'community_org', state: 'pending', active: 1 },
  { key: 'suspended', name: 'Harbor Hobby Hall (demo, suspended)', url: 'https://harbor.example.com/', type: 'community_org', state: 'suspended', active: 0 },
];

const base = {
  first_visit: null,
  max_age: null,
  eligibility_note: null,
  youth_eligible: 0 as const,
  youth_check_complete: 0 as const,
  supervision_note: null,
  companions_note: null,
  cost_note: null,
  official_url: null,
  public_phone: null,
  drop_in_note: null,
  access_note: null,
  recurrence_text: null,
  approval_kind: 'host_confirmed' as const,
};

function listings(): Lst[] {
  return [
    {
      public_id: 'NK-7Q2M4', slug: 'teen-art-studio', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Teen Art Studio',
        summary: 'Drop-in drawing, collage and zine-making for teens. Materials provided.',
        first_visit: 'Check in at the Teen Room desk on the second floor. A library staff member will show you where supplies are. You can work on your own or join a group project. Arriving late is fine.',
        area: 'northside', categories: ['art'], times: ['afternoon'],
        min_age: 13, max_age: 17,
        youth_eligible: 1, youth_check_complete: 1,
        supervision_note: 'Two library staff members supervise every session. No parent or guardian needs to stay. The library asks for a one-time permission form, available at the desk.',
        cost: 'free', application_type: 'website', official_url: 'https://library.example.org/teens/art-studio',
        public_phone: '555-0101',
        venue_name: 'Northside Branch Library, Teen Room', public_address: '100 Example Avenue, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', access_note: 'Elevator to the second floor next to the main entrance.',
        languages: ['en'], schedule_kind: 'recurring', recurrence_text: 'Wednesdays, 3:30–5:00 pm during the school year',
        days: ['weekday'], signup_languages: ['en'],
        review_state: 'approved', due_in_days: 40,
        occurrences: [{ days: 2, hour: 21, minutes: 30 }, { days: 9, hour: 21, minutes: 30 }],
      },
    },
    {
      public_id: 'NK-3H8W1', slug: 'morning-walking-group', org: 'senior', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Morning Walking Group',
        summary: 'A gentle 30-minute group walk around Millbrook Park, followed by coffee indoors.',
        first_visit: 'Meet at the senior center front door at 9:00 am. A volunteer greeter introduces newcomers. In bad weather the group walks laps in the gym instead.',
        area: 'millbrook', categories: ['movement'], times: ['morning'],
        min_age: 18, eligibility_note: 'Open to adults of any age. Most walkers are over 60.',
        companions_note: 'Companions and caregivers are welcome to walk along.',
        cost: 'free', application_type: 'phone', public_phone: '555-0123',
        venue_name: 'Millbrook Senior Center', public_address: '200 Sample Street, Riverbend',
        access_step_free: 'yes', access_restroom: 'unknown',
        languages: ['en'], schedule_kind: 'dated', days: ['weekday'], signup_languages: ['en'],
        transport_note: 'Bus route 4 stops at Sample Street and 2nd Avenue, one block from the front door.', transport_status: 'host_confirmed',
        review_state: 'approved', due_in_days: 60,
        occurrences: [
          { days: 1, hour: 15 },
          { days: 3, hour: 15, status: 'cancelled', note: 'Cancelled for a building closure. The next walk goes ahead as normal.' },
          { days: 8, hour: 15 },
        ],
      },
    },
    {
      public_id: 'NK-9C5D2', slug: 'conversation-circle', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'English–Spanish Conversation Circle',
        summary: 'Practise everyday conversation in English and Spanish in small, friendly groups.',
        first_visit: 'Come to Meeting Room B. A facilitator will pair you with a small group. No registration needed for your first visit.',
        area: 'old-town', categories: ['conversation'], times: ['evening'],
        min_age: 18, cost: 'free', application_type: 'website',
        official_url: 'https://library.example.org/programs/conversation-circle', public_phone: '555-0102',
        venue_name: 'Old Town Branch Library, Meeting Room B', public_address: '300 Placeholder Road, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes',
        languages: ['en', 'es'], schedule_kind: 'recurring', recurrence_text: 'Thursdays, 6:00–7:30 pm',
        days: ['weekday'], signup_languages: ['en'],
        transport_note: 'A visitor mentioned that the 12 bus stops nearby. The host has not confirmed this.', transport_status: 'unverified',
        review_state: 'approved', due_in_days: 75,
      },
      pending: {
        ...base,
        title: 'Conversation Circle (PENDING EDIT — must not be public)',
        summary: 'Unreviewed change.', area: 'old-town', categories: ['conversation'], times: ['evening'],
        min_age: 18, cost: 'paid', application_type: 'website', official_url: 'https://unreviewed.example.com/',
        venue_name: 'Unreviewed venue', public_address: 'Unreviewed address',
        access_step_free: 'unknown', access_restroom: 'unknown', languages: [], schedule_kind: 'recurring',
        review_state: 'pending', approval_kind: null, due_in_days: 90,
      },
    },
    {
      public_id: 'NK-4B7K9', slug: 'board-game-evening', org: 'rec', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Board Game Evening',
        summary: 'Learn and play modern board games. Volunteers teach the rules.',
        area: 'old-town', categories: ['games'], times: ['evening'],
        min_age: 13, eligibility_note: 'Ages 13 and over. Under-16s need an adult present.',
        youth_eligible: 1, youth_check_complete: 0, // safeguards not yet confirmed → not in teen results
        cost: 'free', application_type: 'drop_in', drop_in_note: 'Drop in any time between 6 and 9 pm.', public_phone: '555-0145',
        venue_name: 'Old Town Recreation Center, Room 2', public_address: '400 Demo Lane, Riverbend',
        access_step_free: 'yes', access_restroom: 'no', access_note: 'The accessible restroom is out of service until repairs are complete.',
        languages: ['en'], schedule_kind: 'recurring', recurrence_text: 'Fridays, 6:00–9:00 pm',
        days: ['weekday'],
        review_state: 'approved', due_in_days: 50,
      },
    },
    {
      public_id: 'NK-6P1R3', slug: 'adult-pottery-night', org: 'rec', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Adult Pottery Night',
        summary: 'Hand-building and wheel basics for beginners.',
        area: 'northside', categories: ['art'], times: ['evening'],
        min_age: 18, cost: 'paid', cost_note: 'A materials fee applies — see the host page.',
        application_type: 'website', official_url: 'https://recreation.example.org/classes/pottery',
        venue_name: 'Northside Studio Room', public_address: '110 Example Avenue, Riverbend',
        access_step_free: 'no', access_restroom: 'unknown', access_note: 'Three steps at the studio entrance.',
        languages: ['en'], schedule_kind: 'recurring', recurrence_text: 'Tuesdays, 7:00–9:00 pm',
        days: ['weekday'],
        review_state: 'approved', due_in_days: 30,
      },
    },
    {
      public_id: 'NK-2F6T8', slug: 'chess-club', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Community Chess Club',
        summary: 'Casual games and friendly lessons for all skill levels.',
        area: 'northside', categories: ['games'], times: ['afternoon'],
        min_age: null, cost: 'free', application_type: 'phone', public_phone: '555-0103',
        venue_name: 'Northside Branch Library, Room 1', public_address: '100 Example Avenue, Riverbend',
        access_step_free: 'unknown', access_restroom: 'unknown',
        languages: ['en'], schedule_kind: 'recurring', recurrence_text: 'Saturdays, 1:00–3:00 pm',
        days: ['weekend'],
        review_state: 'approved', due_in_days: 20,
      },
    },
    {
      public_id: 'NK-8M3V5', slug: 'teen-reading-hour', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Teen Reading Hour',
        summary: 'Read together and talk about books.',
        area: 'northside', categories: ['reading'], times: ['afternoon'],
        min_age: 13, max_age: 17, youth_eligible: 1, youth_check_complete: 1,
        supervision_note: 'Listed on the host website as staff-supervised.',
        cost: 'free', application_type: 'website', official_url: 'https://library.example.org/teens/reading',
        venue_name: 'Northside Branch Library', public_address: '100 Example Avenue, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'Mondays, 4:00–5:00 pm',
        days: ['weekday'],
        review_state: 'approved', approval_kind: 'public_source_checked', due_in_days: 45,
      },
    },
    {
      public_id: 'NK-5J9N4', slug: 'park-cleanup-crew', org: 'parks', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Park Cleanup Crew',
        summary: 'Help keep Northside Park clean on Saturday mornings. Gloves, grabbers and bags provided.',
        first_visit: 'Meet at the pavilion by the main gate at 9:00 am. The supervisor gives a short safety briefing, then splits volunteers into small groups.',
        area: 'northside', categories: ['service'], times: ['morning'], days: ['weekend'],
        min_age: 14, eligibility_note: 'Ages 14 and over. Volunteers under 18 need a signed guardian permission form.',
        youth_eligible: 1, youth_check_complete: 1,
        supervision_note: 'A parks department staff supervisor leads every session and stays with the group throughout.',
        cost: 'free', application_type: 'website', official_url: 'https://parks.example.org/volunteer/cleanup',
        public_phone: '555-0130',
        venue_name: 'Northside Park pavilion', public_address: '150 Example Avenue, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', access_note: 'Paved paths around the pavilion. Some cleanup areas are on grass.',
        languages: ['en'], signup_languages: ['en', 'es'],
        role_setting: 'outdoor_group',
        time_commitment: 'About 2 hours per session. Come once or every week.',
        training_note: 'A 10-minute safety briefing at the start of each session. No experience needed.',
        screening_note: 'No background check for supervised group cleanups. The parks department collects the guardian permission form for volunteers under 18.',
        schedule_kind: 'recurring', recurrence_text: 'Saturdays, 9:00–11:00 am',
        review_state: 'approved', due_in_days: 55,
      },
    },
    {
      public_id: 'NK-1W8Q3', slug: 'library-tech-helpers', org: 'library', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Library Tech Helpers',
        summary: 'Help visitors with phones, tablets and library apps at the Northside Branch.',
        area: 'northside', categories: ['service'], times: ['afternoon'], days: ['weekday'],
        min_age: 18,
        supervision_note: 'You work alongside a staff member at the information desk.',
        cost: 'free', application_type: 'website', official_url: 'https://library.example.org/volunteer/tech-helpers',
        public_phone: '555-0109',
        venue_name: 'Northside Branch Library, information desk', public_address: '100 Example Avenue, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'], signup_languages: ['en'],
        role_setting: 'onsite_group',
        time_commitment: 'One 2-hour shift a week for at least three months.',
        training_note: 'Orientation can be done remotely by video call before your first shift.',
        screening_note: 'The library runs a background check for all adult volunteers who help the public.',
        schedule_kind: 'recurring', recurrence_text: 'Weekday afternoon shifts, 2:00–4:00 pm',
        review_state: 'approved', due_in_days: 70,
      },
    },
    {
      public_id: 'NK-6E2Z7', slug: 'food-pantry-sorting', org: 'senior', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Food Pantry Sorting',
        summary: 'Sort and shelve donated food with a small team.',
        area: 'millbrook', categories: ['service'], times: ['morning'], days: ['weekend'],
        min_age: null,
        supervision_note: 'A pantry coordinator leads each shift.',
        cost: 'free', application_type: 'phone', public_phone: '555-0124',
        venue_name: 'Millbrook Senior Center, back hall', public_address: '200 Sample Street, Riverbend',
        access_step_free: 'yes', access_restroom: 'unknown', languages: ['en'],
        role_setting: 'onsite_group',
        time_commitment: 'Three hours, one Saturday a month.',
        training_note: 'Shown on the day.',
        screening_note: 'Call the center to ask about screening and age rules.',
        schedule_kind: 'recurring', recurrence_text: 'First Saturday of the month, 9:00 am–noon',
        review_state: 'approved', due_in_days: 50,
      },
    },
    // ---------- Must never be public ----------
    {
      public_id: 'NK-1X4E7', slug: 'knitting-circle', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Knitting Circle (EXPIRED fixture)', summary: 'Review deadline has passed.',
        area: 'northside', categories: ['art'], times: ['morning'], min_age: 18, cost: 'free',
        application_type: 'phone', public_phone: '555-0104',
        venue_name: 'Northside Branch Library', public_address: '100 Example Avenue, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'Mondays, 10:00 am', review_state: 'approved', due_in_days: -1,
      },
    },
    {
      public_id: 'NK-0S6Y2', slug: 'model-train-club', org: 'rec', kind: 'program', state: 'suspended',
      active: {
        ...base,
        title: 'Model Train Club (SUSPENDED fixture)', summary: 'Suspended pending review.',
        area: 'old-town', categories: ['games'], times: ['evening'], min_age: 18, cost: 'free',
        application_type: 'phone', public_phone: '555-0146',
        venue_name: 'Old Town Recreation Center', public_address: '400 Demo Lane, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'Wednesdays, 7:00 pm', review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-7U2A6', slug: 'book-swap', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Book Swap (UNAPPROVED fixture)', summary: 'Revision is still pending review.',
        area: 'old-town', categories: ['reading'], times: ['afternoon'], min_age: null, cost: 'free',
        application_type: 'phone', public_phone: '555-0105',
        venue_name: 'Old Town Branch Library', public_address: '300 Placeholder Road, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'First Sunday of the month',
        review_state: 'pending', approval_kind: null, due_in_days: 60,
      },
    },
    { public_id: 'NK-3G8B1', slug: 'draft-garden-talk', org: 'library', kind: 'program', state: 'published', active: null },
    {
      public_id: 'NK-9L5C3', slug: 'social-mixer', org: 'unverified', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Social Mixer (UNVERIFIED HOST fixture)', summary: 'Host identity not yet verified.',
        area: 'old-town', categories: ['conversation'], times: ['evening'], min_age: 18, cost: 'free',
        application_type: 'website', official_url: 'https://sunny.example.com/mixer',
        venue_name: 'Unknown', public_address: 'Unknown', access_step_free: 'unknown', access_restroom: 'unknown',
        languages: ['en'], schedule_kind: 'recurring', recurrence_text: 'Fridays', review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-4D1F9', slug: 'craft-hour', org: 'suspended', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Craft Hour (SUSPENDED HOST fixture)', summary: 'Host organization suspended.',
        area: 'northside', categories: ['art'], times: ['afternoon'], min_age: 18, cost: 'free',
        application_type: 'website', official_url: 'https://harbor.example.com/craft',
        venue_name: 'Harbor Hobby Hall', public_address: '500 Harbor Way, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'Sundays', review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-6H3K2', slug: 'holiday-card-workshop', org: 'library', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Holiday Card Workshop (PAST fixture)', summary: 'One-off session that has ended.',
        area: 'millbrook', categories: ['art'], times: ['afternoon'], min_age: null, cost: 'free',
        application_type: 'phone', public_phone: '555-0106',
        venue_name: 'Millbrook Library', public_address: '210 Sample Street, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'dated', review_state: 'approved', due_in_days: 60,
        occurrences: [{ days: -1, hour: 20 }],
      },
    },
    {
      public_id: 'NK-2R7M8', slug: 'lantern-walk', org: 'parks', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Lantern Walk (CANCELLED fixture)', summary: 'Only future session is cancelled.',
        area: 'millbrook', categories: ['movement'], times: ['evening'], min_age: null, cost: 'free',
        application_type: 'phone', public_phone: '555-0107',
        venue_name: 'Millbrook Park', public_address: '220 Sample Street, Riverbend',
        access_step_free: 'unknown', access_restroom: 'unknown', languages: ['en'],
        schedule_kind: 'dated', review_state: 'approved', due_in_days: 60,
        occurrences: [{ days: 5, hour: 0, status: 'cancelled' }],
      },
    },
    {
      public_id: 'NK-8T4P6', slug: 'eastport-garden-club', org: 'parks', kind: 'program', state: 'published',
      active: {
        ...base,
        title: 'Eastport Garden Club (DISABLED AREA fixture)', summary: 'Area not enabled.',
        area: 'eastport', categories: ['service'], times: ['morning'], min_age: 18, cost: 'free',
        application_type: 'phone', public_phone: '555-0108',
        venue_name: 'Eastport Garden', public_address: '600 Eastport Road, Riverbend',
        access_step_free: 'yes', access_restroom: 'yes', languages: ['en'],
        schedule_kind: 'recurring', recurrence_text: 'Saturdays', review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-5K1H8', slug: 'home-visit-companions', org: 'senior', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Home Visit Companions (DISALLOWED ROLE fixture)', summary: 'One-to-one visits in private homes are outside the pilot policy.',
        area: 'millbrook', categories: ['service'], times: ['afternoon'], min_age: 18,
        supervision_note: 'None on site.', cost: 'free', application_type: 'phone', public_phone: '555-0125',
        venue_name: 'Private homes', public_address: 'Various', access_step_free: 'unknown', access_restroom: 'unknown',
        languages: ['en'], role_setting: null, schedule_kind: 'recurring', recurrence_text: 'Flexible',
        review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-9N4J2', slug: 'festival-greeters', org: 'rec', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Festival Greeters (UNVERIFIED LINK fixture)', summary: 'Application link not yet checked by a reviewer.',
        area: 'old-town', categories: ['service'], times: ['afternoon'], min_age: 18,
        supervision_note: 'Event staff supervise.', cost: 'free', application_type: 'website',
        official_url: 'https://signup.example.com/festival', destination_verified: 0,
        venue_name: 'Old Town Square', public_address: '410 Demo Lane, Riverbend', access_step_free: 'yes', access_restroom: 'unknown',
        languages: ['en'], role_setting: 'event_group', schedule_kind: 'recurring', recurrence_text: 'Summer weekends',
        review_state: 'approved', due_in_days: 60,
      },
    },
    {
      public_id: 'NK-2C7T5', slug: 'trail-crew', org: 'parks', kind: 'volunteer', state: 'published',
      active: {
        ...base,
        title: 'Trail Crew (NO SUPERVISION fixture)', summary: 'No supervision statement recorded.',
        area: 'millbrook', categories: ['service'], times: ['morning'], min_age: 18,
        cost: 'free', application_type: 'phone', public_phone: '555-0131',
        venue_name: 'Millbrook Trail', public_address: '230 Sample Street, Riverbend', access_step_free: 'no', access_restroom: 'no',
        languages: ['en'], role_setting: 'outdoor_group', schedule_kind: 'recurring', recurrence_text: 'Sundays',
        review_state: 'approved', due_in_days: 60,
      },
    },
  ];
}

/** Returns SQL statements (no transaction wrapper; D1 executes files atomically per statement). */
export function buildDemoSql(now: Date = new Date()): string[] {
  const out: string[] = [];
  const stamp = iso(now);
  const areaIds = new Map<string, number>();
  AREAS.forEach((a, i) => {
    const id = i + 1;
    areaIds.set(a.slug, id);
    out.push(
      `INSERT INTO areas (id, slug, public_label, region_id, timezone, enabled, sort_order, is_demo) VALUES (${[id, a.slug, a.label, 'riverbend-demo', TZ, a.enabled, a.sort, 1].map(q).join(', ')});`,
    );
  });
  const orgIds = new Map<string, number>();
  ORGS.forEach((o, i) => {
    const id = i + 1;
    orgIds.set(o.key, id);
    out.push(
      `INSERT INTO organizations (id, public_name, official_url, organization_type, identity_review_state, review_evidence_ref, active, is_demo) VALUES (${[id, o.name, o.url, o.type, o.state, o.state === 'verified' ? `demo-evidence-${o.key}` : null, o.active, 1].map(q).join(', ')});`,
    );
  });

  let revId = 0;
  let occId = 0;
  const revisionSql = (listingId: number, r: Rev): number => {
    revId += 1;
    const approved = r.review_state === 'approved';
    const cols: Record<string, V> = {
      id: revId,
      listing_id: listingId,
      title: r.title,
      summary: r.summary,
      first_visit: r.first_visit ?? null,
      area_id: areaIds.get(r.area) ?? null,
      categories: JSON.stringify(r.categories),
      times_of_day: JSON.stringify(r.times),
      min_age: r.min_age,
      max_age: r.max_age ?? null,
      eligibility_note: r.eligibility_note ?? null,
      youth_eligible: r.youth_eligible ?? 0,
      youth_check_complete: r.youth_check_complete ?? 0,
      supervision_note: r.supervision_note ?? null,
      companions_note: r.companions_note ?? null,
      cost: r.cost,
      cost_note: r.cost_note ?? null,
      application_type: r.application_type,
      official_url: r.official_url ?? null,
      public_phone: r.public_phone ?? null,
      drop_in_note: r.drop_in_note ?? null,
      venue_name: r.venue_name,
      public_address: r.public_address,
      access_step_free: r.access_step_free,
      access_restroom: r.access_restroom,
      access_note: r.access_note ?? null,
      languages: JSON.stringify(r.languages),
      schedule_kind: r.schedule_kind,
      recurrence_text: r.recurrence_text ?? null,
      review_state: r.review_state,
      approval_kind: approved ? (r.approval_kind ?? 'host_confirmed') : null,
      reviewed_at: approved ? iso(new Date(now.getTime() - 10 * DAY)) : null,
      review_due_at: iso(new Date(now.getTime() + r.due_in_days * DAY)),
      created_at: stamp,
      destination_verified: r.destination_verified ?? 1,
      day_types: JSON.stringify(r.days ?? []),
      signup_languages: JSON.stringify(r.signup_languages ?? []),
      transport_note: r.transport_note ?? null,
      transport_status: r.transport_status ?? null,
      role_setting: r.role_setting ?? null,
      time_commitment: r.time_commitment ?? null,
      training_note: r.training_note ?? null,
      screening_note: r.screening_note ?? null,
    };
    out.push(
      `INSERT INTO listing_revisions (${Object.keys(cols).join(', ')}) VALUES (${Object.values(cols).map(q).join(', ')});`,
    );
    for (const o of r.occurrences ?? []) {
      occId += 1;
      const start = at(now, o.days, o.hour, o.minutes ?? 0);
      const end = new Date(start.getTime() + 90 * 60_000);
      out.push(
        `INSERT INTO occurrences (id, revision_id, starts_at, ends_at, timezone, status, note) VALUES (${[occId, revId, iso(start), iso(end), TZ, o.status ?? 'scheduled', o.note ?? null].map(q).join(', ')});`,
      );
    }
    return revId;
  };

  listings().forEach((l, i) => {
    const id = i + 1;
    out.push(
      `INSERT INTO listings (id, public_id, organization_id, slug, kind, publication_state, active_revision_id, created_at, updated_at, row_version, is_demo) VALUES (${[id, l.public_id, orgIds.get(l.org) ?? null, l.slug, l.kind, l.state, null, stamp, stamp, 1, 1].map(q).join(', ')});`,
    );
    if (l.active) {
      const activeId = revisionSql(id, l.active);
      out.push(`UPDATE listings SET active_revision_id = ${activeId} WHERE id = ${id};`);
    }
    if (l.pending) revisionSql(id, l.pending);
  });
  return out;
}
