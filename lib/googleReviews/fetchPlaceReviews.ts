import { unstable_noStore as noStore } from 'next/cache'
import {
  extractGoogleMapsCid,
  extractGooglePlaceId,
  looksLikeGoogleSearchReviewsLink,
} from '@/lib/googleReviews/extractPlaceIdFromUrl'
import {
  expandGoogleMapsShareLink,
  looksLikeShortGoogleMapsLink,
} from '@/lib/googleReviews/expandMapsShareLink'
import { findPlaceIdFromFreeTextQuery, findPlaceIdFromMapsExpandedUrl } from '@/lib/googleReviews/findPlaceIdFromText'
import { BUSINESS_GEO, SITE_NAME } from '@/lib/siteConfig'

const GOOGLE_PLACE_DETAILS_URL = 'https://maps.googleapis.com/maps/api/place/details/json'
const PLACE_TEXT_SEARCH_URL = 'https://maps.googleapis.com/maps/api/place/textsearch/json'

export type GoogleReview = {
  author_name: string
  profile_photo_url?: string
  rating: number
  relative_time_description: string
  text: string
  time?: number
}

export type GoogleReviewsResponse = {
  name?: string
  rating?: number
  user_ratings_total?: number
  reviews?: GoogleReview[]
  /** True when `reviews` array came from Google with at least one entry */
  liveReviewsSynced: boolean
  /** Internal / API debugging: why sync failed or Google status when not OK */
  placesStatus?: string
  placesErrorMessage?: string
}

type PlaceDetailsResult = {
  place_id?: string
  name?: string
  rating?: number
  user_ratings_total?: number
  reviews?: GoogleReview[]
}

type PlaceDetailsApiResponse = {
  result?: PlaceDetailsResult
  status: string
  error_message?: string
}

function placeDetailsUserMessage(status: string): string {
  switch (status) {
    case 'REQUEST_DENIED':
      return 'Google denied the request. In Google Cloud: enable the Places API, link a billing account, and ensure the key allows server requests to Places (not only Maps JavaScript).'
    case 'OVER_QUERY_LIMIT':
      return 'Google reported quota or rate limits. Check billing and usage in Google Cloud.'
    case 'INVALID_REQUEST':
      return 'Google reported an invalid request. Use a Place ID starting with ChIJ… (not the numeric Maps cid alone in place_id). You may paste https://www.google.com/maps?cid=… or set GOOGLE_PLACE_ID to the ChIJ… value from Place ID Finder.'
    case 'NOT_FOUND':
      return 'That place was not found. The Place ID (ChIJ…) may be outdated, or Google did not accept a numeric Maps cid on Place Details. Use a fresh ChIJ from Place ID Finder, a Maps “Share” link, or remove a numeric-only GOOGLE_PLACE_ID so automatic discovery can run.'
    default:
      return 'Google Places returned an error. See the Places API setup guide in the repository docs.'
  }
}

function normalizePlaceOrCidInput(raw: string): string {
  return raw.trim().replace(/\s+/g, '')
}

/** Decimal Maps CID (not ChIJ…) — use `cid=` on Place Details, not `place_id=`. */
function looksLikeDecimalGoogleCid(s: string): boolean {
  return /^\d{8,24}$/.test(s)
}

type ResolvePlaceEnvOpts = { omitNumericExplicitPlace?: boolean }

async function resolvePlaceId(opts?: ResolvePlaceEnvOpts): Promise<string | null> {
  const explicitRaw =
    process.env.GOOGLE_PLACE_ID?.trim() ||
    process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim()
  if (explicitRaw) {
    if (looksLikeShortGoogleMapsLink(explicitRaw)) {
      const expanded = await expandGoogleMapsShareLink(explicitRaw)
      if (expanded) {
        const fromShort = extractGooglePlaceId(expanded) || extractGoogleMapsCid(expanded)
        if (fromShort) {
          if (!(opts?.omitNumericExplicitPlace && looksLikeDecimalGoogleCid(fromShort))) {
            return fromShort
          }
        }
      }
    }

    if (/https?:\/\//i.test(explicitRaw) || /google\.com\/maps|maps\.google/.test(explicitRaw)) {
      const fromUrl = extractGooglePlaceId(explicitRaw) || extractGoogleMapsCid(explicitRaw)
      if (fromUrl) {
        if (!(opts?.omitNumericExplicitPlace && looksLikeDecimalGoogleCid(fromUrl))) {
          return fromUrl
        }
      }
    }

    const explicit = normalizePlaceOrCidInput(explicitRaw)
    if (explicit && !/^https?:\/\//i.test(explicit)) {
      if (opts?.omitNumericExplicitPlace && looksLikeDecimalGoogleCid(explicit)) {
        /* fall through to Maps URL candidates */
      } else {
        return explicit
      }
    }
  }

  const candidates = [
    process.env.GOOGLE_MAPS_BUSINESS_URL?.trim(),
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim(),
  ].filter(Boolean) as string[]

  for (const raw of candidates) {
    const direct = extractGooglePlaceId(raw)
    if (direct) return direct
    const cid = extractGoogleMapsCid(raw)
    if (cid) return cid
  }

  for (const raw of candidates) {
    if (!looksLikeShortGoogleMapsLink(raw)) continue
    const expanded = await expandGoogleMapsShareLink(raw)
    if (!expanded) continue
    const fromExpanded = extractGooglePlaceId(expanded)
    if (fromExpanded) return fromExpanded
    const cidExpanded = extractGoogleMapsCid(expanded)
    if (cidExpanded) return cidExpanded
  }

  return null
}

/** After resolvePlaceId: expand short links and use Find Place if URL has no ChIJ… */
async function resolvePlaceIdWithFindPlace(
  apiKey: string,
  opts?: ResolvePlaceEnvOpts,
): Promise<string | null> {
  let direct = await resolvePlaceId(opts)
  if (direct) return direct

  const candidates = [
    process.env.GOOGLE_MAPS_BUSINESS_URL?.trim(),
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim(),
  ].filter(Boolean) as string[]

  const expandedUrls: string[] = []
  for (const raw of candidates) {
    if (looksLikeShortGoogleMapsLink(raw)) {
      const expanded = await expandGoogleMapsShareLink(raw)
      if (expanded) expandedUrls.push(expanded)
    } else if (/google\.com\/maps|maps\.google/.test(raw)) {
      expandedUrls.push(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    }
  }

  for (const url of expandedUrls) {
    if (extractGooglePlaceId(url)) continue
    const found = await findPlaceIdFromMapsExpandedUrl(url, apiKey)
    if (found) return found
  }

  return null
}

async function discoverPlaceIdChain(
  apiKey: string,
  opts?: ResolvePlaceEnvOpts,
): Promise<string | null> {
  let placeId = await resolvePlaceIdWithFindPlace(apiKey, opts)
  if (!placeId) {
    placeId = await resolvePlaceIdFromVerifiedBusinessPhone(apiKey)
  }
  if (!placeId) {
    placeId = await resolvePlaceIdFromBrandPlusPhoneFindPlace(apiKey)
  }
  if (!placeId) {
    placeId = await resolvePlaceIdFromDenverTextSearchAndPhone(apiKey)
  }
  if (!placeId) {
    placeId = await resolvePlaceIdFromDefaultReviewsCid(apiKey)
  }
  return placeId
}

async function placeDetailsCidToPlaceId(
  apiKey: string,
  cid: string,
): Promise<{ ok: true; placeId: string } | { ok: false; status: string }> {
  const cidParams = new URLSearchParams({
    cid,
    fields: 'place_id',
    key: apiKey.trim(),
    language: 'en',
  })
  try {
    const cidRes = await fetch(`${GOOGLE_PLACE_DETAILS_URL}?${cidParams.toString()}`, {
      cache: 'no-store',
    })
    const cidData = (await cidRes.json()) as PlaceDetailsApiResponse
    if (cidData.status === 'OK' && cidData.result?.place_id) {
      return { ok: true, placeId: cidData.result.place_id }
    }
    return { ok: false, status: cidData.status || 'NOT_FOUND' }
  } catch {
    return { ok: false, status: 'FETCH_ERROR' }
  }
}

function missingPlaceIdHelpMessage(): string {
  const candidates = [
    process.env.GOOGLE_MAPS_BUSINESS_URL?.trim(),
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim(),
  ].filter(Boolean) as string[]

  if (candidates.some((c) => looksLikeGoogleSearchReviewsLink(c))) {
    return 'Your URL looks like a Google Search reviews link (#lrd=…). The Places API cannot use that. In Vercel, set GOOGLE_PLACE_ID to the raw ChIJ… value, or replace the URL with a Google Maps “Share” link (maps.google.com / maps.app.goo.gl) for this business.'
  }

  if (candidates.length === 0) {
    return 'No server-side place is configured. The site tries to find Summit Flooring by phone (NEXT_PUBLIC_PHONE_NUMBER, default 720-751-9813) and by Places Text Search near Denver; if that still fails, set GOOGLE_PLACE_ID to the raw ChIJ… from Google’s Place ID Finder, or paste a Maps share link in GOOGLE_MAPS_BUSINESS_URL. The default “reviews on Google” link in code is a Google Search URL and cannot supply a Place ID.'
  }

  return 'Set GOOGLE_PLACE_ID or NEXT_PUBLIC_GOOGLE_PLACE_ID to the raw ChIJ… value, or use a Google Maps / maps.app.goo.gl share link that contains the place. If lookup by phone or CID failed, confirm the number on your Google Business Profile matches NEXT_PUBLIC_PHONE_NUMBER on the server (see docs/google-places-reviews-setup.md).'
}

/** Same default as `SITE_PHONE_TEL` when `NEXT_PUBLIC_PHONE_NUMBER` is unset. */
function sitePhoneDigits10(): string {
  const raw = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? '').replace(/\D/g, '')
  if (raw.length === 10) return raw
  if (raw.length === 11 && raw.startsWith('1')) return raw.slice(1)
  return '7207519813'
}

function phoneFindPlaceQueries(): string[] {
  const d = sitePhoneDigits10()
  const e164 = `+1${d}`
  const national = `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
  return [e164, national, d]
}

function internationalPhoneToUs10Digits(raw: string | undefined | null): string | null {
  if (!raw?.trim()) return null
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1)
  if (digits.length === 10) return digits
  return null
}

/** Avoid showing another company when Find Place matches the wrong listing. */
function gbpNameLooksLikeSummitFlooring(name: string | undefined): boolean {
  if (!name?.trim()) return false
  const n = name.toLowerCase()
  return n.includes('senior') && n.includes('floor')
}

type PlaceDetailsNamePhone = {
  status?: string
  result?: {
    name?: string
    international_phone_number?: string
    formatted_phone_number?: string
  }
}

function phoneFieldsToUs10Digits(
  international?: string | null,
  formatted?: string | null,
): string | null {
  return (
    internationalPhoneToUs10Digits(international ?? undefined) ??
    internationalPhoneToUs10Digits(formatted ?? undefined)
  )
}

async function fetchPlaceNameAndPhoneUs10(
  apiKey: string,
  placeId: string,
): Promise<{ name?: string; phone10: string | null } | null> {
  const params = new URLSearchParams({
    place_id: placeId,
    fields: 'name,international_phone_number,formatted_phone_number',
    key: apiKey.trim(),
  })
  try {
    const res = await fetch(`${GOOGLE_PLACE_DETAILS_URL}?${params.toString()}`, { cache: 'no-store' })
    const data = (await res.json()) as PlaceDetailsNamePhone
    if (data.status !== 'OK' || !data.result) return null
    return {
      name: data.result.name,
      phone10: phoneFieldsToUs10Digits(
        data.result.international_phone_number,
        data.result.formatted_phone_number,
      ),
    }
  } catch {
    return null
  }
}

/**
 * Find Place often ignores bare US phone; try branded queries with the public number.
 */
async function resolvePlaceIdFromBrandPlusPhoneFindPlace(apiKey: string): Promise<string | null> {
  const d = sitePhoneDigits10()
  const want = d
  const queries = [
    `${SITE_NAME} +1${d} Denver CO`,
    `${SITE_NAME} (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)} Colorado`,
    `${SITE_NAME} ${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`,
  ]
  for (const q of queries) {
    const placeId = await findPlaceIdFromFreeTextQuery(apiKey, q, {
      kind: 'circle',
      lat: BUSINESS_GEO.latitude,
      lng: BUSINESS_GEO.longitude,
      radiusMeters: 50000,
    })
    if (!placeId) continue
    const meta = await fetchPlaceNameAndPhoneUs10(apiKey, placeId)
    if (!meta) continue
    if (!gbpNameLooksLikeSummitFlooring(meta.name)) continue
    if (meta.phone10 === want) return placeId
  }
  return null
}

/**
 * Text Search near Denver, keep Summit Flooring–named rows, pick the one whose GBP phone matches the site.
 */
async function resolvePlaceIdFromDenverTextSearchAndPhone(apiKey: string): Promise<string | null> {
  const want = sitePhoneDigits10()
  const params = new URLSearchParams({
    query: `${SITE_NAME} Denver Colorado`,
    key: apiKey.trim(),
    location: `${BUSINESS_GEO.latitude},${BUSINESS_GEO.longitude}`,
    radius: '50000',
  })
  try {
    const res = await fetch(`${PLACE_TEXT_SEARCH_URL}?${params.toString()}`, { cache: 'no-store' })
    const data = (await res.json()) as {
      status?: string
      results?: Array<{ place_id?: string; name?: string }>
    }
    if (data.status !== 'OK' || !data.results?.length) return null

    const named = data.results.filter((r) => r.place_id && gbpNameLooksLikeSummitFlooring(r.name))
    if (named.length === 0) return null

    for (const r of named.slice(0, 8)) {
      const meta = await fetchPlaceNameAndPhoneUs10(apiKey, r.place_id!)
      if (!meta) continue
      if (meta.phone10 === want) return r.place_id!
    }

    if (named.length === 1) {
      const onlyId = named[0].place_id!
      const meta = await fetchPlaceNameAndPhoneUs10(apiKey, onlyId)
      if (meta?.phone10 == null) return onlyId
    }
  } catch {
    return null
  }
  return null
}

/**
 * Find Place by public phone variants; require Summit Flooring–like name and matching international phone when Google returns it.
 */
async function resolvePlaceIdFromVerifiedBusinessPhone(apiKey: string): Promise<string | null> {
  const want = sitePhoneDigits10()
  for (const input of phoneFindPlaceQueries()) {
    const placeId = await findPlaceIdFromFreeTextQuery(apiKey, input)
    if (!placeId) continue
    const meta = await fetchPlaceNameAndPhoneUs10(apiKey, placeId)
    if (!meta) continue
    if (!gbpNameLooksLikeSummitFlooring(meta.name)) continue
    if (meta.phone10 === want) return placeId
    if (meta.phone10 == null) return placeId
  }
  return null
}

/**
 * Maps CID (decimal) from the default Google Search reviews URL in
 * `getGoogleBusinessProfileUrl` (`#lrd=0x2dd47a74824e3cc9:0xbcd70de3b929964c` → low 64 bits as unsigned decimal).
 * Same listing as https://www.google.com/maps?cid=13607360070838490700 (Summit Flooring).
 * Place Details (legacy) may resolve `cid` → `place_id`; we still validate name + phone before use.
 */
const SENIOR_FLOORS_DEFAULT_REVIEWS_CID = '13607360070838490700'

async function resolvePlaceIdFromDefaultReviewsCid(apiKey: string): Promise<string | null> {
  const want = sitePhoneDigits10()
  const params = new URLSearchParams({
    cid: SENIOR_FLOORS_DEFAULT_REVIEWS_CID,
    fields: 'place_id,name,international_phone_number,formatted_phone_number',
    key: apiKey.trim(),
    language: 'en',
  })
  try {
    const res = await fetch(`${GOOGLE_PLACE_DETAILS_URL}?${params.toString()}`, { cache: 'no-store' })
    const data = (await res.json()) as {
      status?: string
      result?: {
        place_id?: string
        name?: string
        international_phone_number?: string
        formatted_phone_number?: string
      }
    }
    if (data.status !== 'OK' || !data.result?.place_id) return null
    if (!gbpNameLooksLikeSummitFlooring(data.result.name)) return null
    const got = phoneFieldsToUs10Digits(
      data.result.international_phone_number,
      data.result.formatted_phone_number,
    )
    if (got === want) return data.result.place_id
    if (got == null) return data.result.place_id
    return null
  } catch {
    return null
  }
}

/**
 * Loads Google Business reviews via Places API (Place Details).
 * Set GOOGLE_PLACES_API_KEY plus either GOOGLE_PLACE_ID or a Maps link in
 * GOOGLE_MAPS_BUSINESS_URL / NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL (Place ID is parsed from common URL shapes).
 */
export async function fetchPlaceReviews(): Promise<GoogleReviewsResponse> {
  noStore()

  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  if (!apiKey?.trim()) {
    return {
      reviews: [],
      liveReviewsSynced: false,
      placesStatus: 'MISSING_API_KEY',
      placesErrorMessage: 'Set GOOGLE_PLACES_API_KEY in the server environment (e.g. Vercel).',
    }
  }

  let placeId = await discoverPlaceIdChain(apiKey)

  if (!placeId) {
    return {
      reviews: [],
      liveReviewsSynced: false,
      placesStatus: 'MISSING_PLACE_ID',
      placesErrorMessage: missingPlaceIdHelpMessage(),
    }
  }

  let canonicalPlaceId = normalizePlaceOrCidInput(placeId)
  if (looksLikeDecimalGoogleCid(canonicalPlaceId)) {
    const cidLookup = await placeDetailsCidToPlaceId(apiKey, canonicalPlaceId)
    if (cidLookup.ok) {
      canonicalPlaceId = cidLookup.placeId
    } else {
      const rediscovered = await discoverPlaceIdChain(apiKey, { omitNumericExplicitPlace: true })
      if (!rediscovered) {
        return {
          reviews: [],
          liveReviewsSynced: false,
          placesStatus: cidLookup.status,
          placesErrorMessage: `${placeDetailsUserMessage(cidLookup.status)} If GOOGLE_PLACE_ID is only digits (Maps cid), remove it or replace it with the full ChIJ… from Place ID Finder — Google often returns NOT_FOUND for cid on Place Details.`,
        }
      }
      canonicalPlaceId = normalizePlaceOrCidInput(rediscovered)
      if (looksLikeDecimalGoogleCid(canonicalPlaceId)) {
        const second = await placeDetailsCidToPlaceId(apiKey, canonicalPlaceId)
        if (!second.ok) {
          return {
            reviews: [],
            liveReviewsSynced: false,
            placesStatus: second.status,
            placesErrorMessage: placeDetailsUserMessage(second.status),
          }
        }
        canonicalPlaceId = second.placeId
      }
    }
  }

  const params = new URLSearchParams({
    place_id: canonicalPlaceId,
    fields: 'name,rating,user_ratings_total,reviews',
    key: apiKey.trim(),
    language: 'en',
  })

  try {
    const res = await fetch(`${GOOGLE_PLACE_DETAILS_URL}?${params.toString()}`, {
      cache: 'no-store',
    })
    const data: PlaceDetailsApiResponse = await res.json()

    if (data.status !== 'OK' || !data.result) {
      return {
        reviews: [],
        liveReviewsSynced: false,
        placesStatus: data.status,
        placesErrorMessage: placeDetailsUserMessage(data.status),
      }
    }

    const reviews = data.result.reviews ?? []
    return {
      name: data.result.name,
      rating: data.result.rating,
      user_ratings_total: data.result.user_ratings_total,
      reviews,
      liveReviewsSynced: reviews.length > 0,
      placesStatus: 'OK',
      placesErrorMessage:
        reviews.length === 0
          ? 'Google returned OK but no review snippets (some listings return empty reviews in the API).'
          : undefined,
    }
  } catch {
    return {
      reviews: [],
      liveReviewsSynced: false,
      placesStatus: 'FETCH_ERROR',
      placesErrorMessage: 'Network error calling Google Places.',
    }
  }
}
