/**
 * Canonical business + local SEO facts for Summit Flooring (Denver metro).
 * Override street / ZIP / coordinates via NEXT_PUBLIC_* in production if needed.
 */

export const SITE_NAME = 'Summit Flooring'
export const SITE_NAME_SHORT = 'Summit Flooring'

export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '')
  if (!raw) return 'https://summitflooring.com'
  try {
    void new URL(raw)
    return raw
  } catch {
    return 'https://summitflooring.com'
  }
}

/** Display string; override with NEXT_PUBLIC_PHONE_DISPLAY in production. */
export const SITE_PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || '(720) 695-9636'

/** Click-to-call href; use NEXT_PUBLIC_PHONE_TEL or derive from NEXT_PUBLIC_PHONE_NUMBER. */
export const SITE_PHONE_TEL =
  process.env.NEXT_PUBLIC_PHONE_TEL?.trim() ||
  (process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim()
    ? `tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER.replace(/\s/g, '')}`
    : 'tel:+17206959636')
/** ITU-T E.123 style for JSON-LD */
export const SITE_PHONE_SCHEMA = '+1-720-695-9636'

/** Primary contact email */
export const SITE_EMAIL =
  process.env.NEXT_PUBLIC_SITE_EMAIL?.trim() || 'contact@summit-floors.com'

export const SITE_EMAIL_MAILTO = `mailto:${SITE_EMAIL}`

/**
 * Primary business mailing / office address (JSON-LD / Maps).
 * Public UI prefers {@link SERVICE_AREA_SHORT} for how customers find you.
 */
export const BUSINESS_ADDRESS = {
  streetAddress: process.env.NEXT_PUBLIC_BUSINESS_STREET?.trim() || 'Denver Metro',
  addressLocality: 'Denver',
  addressRegion: 'CO',
  postalCode: process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE?.trim() || '80202',
  addressCountry: 'US' as const,
}

/** Shown in footer, contact, estimate forms — service territory, not a doorstep address. */
export const SERVICE_AREA_SHORT = 'Serving up to 40 miles from Denver, CO'

/** City, state, ZIP — second line of a typical US address block */
export function getBusinessAddressCityStateZip(): string {
  return `${BUSINESS_ADDRESS.addressLocality}, ${BUSINESS_ADDRESS.addressRegion} ${BUSINESS_ADDRESS.postalCode}`
}

/** One line: street + city/state/ZIP */
export function getBusinessAddressSingleLine(): string {
  return `${BUSINESS_ADDRESS.streetAddress}, ${getBusinessAddressCityStateZip()}`
}

/** Google Maps search URL for directions / “open in maps” */
export function getGoogleMapsBusinessSearchUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Denver, CO')}`
}

function readBusinessCoord(raw: string | undefined, fallback: number): number {
  const v = raw?.trim()
  if (!v) return fallback
  const n = Number.parseFloat(v)
  return Number.isFinite(n) ? n : fallback
}

/** Approximate coordinates for Denver metro; override with NEXT_PUBLIC_BUSINESS_LAT / LNG */
export const BUSINESS_GEO = {
  latitude: readBusinessCoord(process.env.NEXT_PUBLIC_BUSINESS_LAT, 39.7392),
  longitude: readBusinessCoord(process.env.NEXT_PUBLIC_BUSINESS_LNG, -104.9903),
}

/** ~40 miles in meters (schema.org geoRadius) */
export const SERVICE_RADIUS_METERS = 64374

export const SERVICE_AREA_DESCRIPTION =
  'Serving homes and projects within approximately 40 miles of Denver, Colorado, including Aurora, Lakewood, Boulder, Westminster, Thornton, Arvada, Centennial, Highlands Ranch, Parker, Castle Rock, and the greater Front Range metro.'

/** Typical business hours (adjust to match your real schedule) */
export const OPENING_HOURS_SPEC = [
  {
    '@type': 'OpeningHoursSpecification' as const,
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
]

export const DEFAULT_OG_IMAGE_PATH = '/assets/logoSummitFlooring.png'

/** Google Business Profile or Maps URL for “read reviews” CTAs site-wide. */
export function getGoogleBusinessProfileUrl(): string {
  const u = process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim()
  if (u) return u
  return 'https://www.google.com/search?q=google+reviews+summit+flooring#lrd=0x2dd47a74824e3cc9:0xbcd70de3b929964c,1,,,,'
}

/**
 * Fallback rating block for UI when Place Details does not return totals.
 * Keep in sync with your live Google Business Profile headline.
 */
export const GOOGLE_BUSINESS_RATING_DISPLAY = {
  averageRating: 5,
  /** Shown as “{label} reviews on Google” when API count is missing */
  reviewCountLabel: '31',
} as const

/** Colorado Front Range ZIP validation (estimate requests) */
export function isFrontRangeServiceZip(zip: string): boolean {
  const digits = zip.replace(/\D/g, '').slice(0, 5)
  if (digits.length !== 5) return false
  const n = parseInt(digits, 10)
  // Broad Denver–Boulder–N. CO corridor; excludes far plains / mountains
  return n >= 80001 && n <= 80699
}
