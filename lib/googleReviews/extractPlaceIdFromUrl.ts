/**
 * Extract Google Place ID (e.g. ChIJ…) from a Maps / Business Profile URL or from a raw ID string.
 * Users can paste "Share" links from Google Maps; combine with GOOGLE_PLACES_API_KEY on the server.
 */

/** Google Place IDs commonly start with ChIJ or GhIJ (alphanumeric, length varies). */
const STANDALONE_PLACE_ID = /^((?:ChIJ|GhIJ)[A-Za-z0-9_-]{10,})$/

/** Match !1sChIJ… embedded in long Maps URLs */
const DATA_EMBEDDED = /!1s((?:ChIJ|GhIJ)[A-Za-z0-9_-]{10,})/

/**
 * True for Google Search URLs that open the review widget (`#lrd=0x…:0x…`).
 * The Places API does not accept these; use a Maps share link or raw `ChIJ…` Place ID.
 */
/** Decimal `cid=` from `google.com/maps?...&cid=` (not a ChIJ place_id). */
export function extractGoogleMapsCid(raw: string | undefined | null): string | null {
  if (raw == null) return null
  const s = String(raw).trim()
  if (!s) return null

  const withProtocol = /^https?:\/\//i.test(s) ? s : `https://${s}`
  try {
    const u = new URL(withProtocol)
    const cid = u.searchParams.get('cid')?.trim()
    if (cid && /^\d{8,24}$/.test(cid)) return cid
  } catch {
    const m = s.match(/[?&#]cid=(\d{8,24})\b/)
    if (m?.[1]) return m[1]
  }
  return null
}

export function looksLikeGoogleSearchReviewsLink(raw: string | undefined | null): boolean {
  if (raw == null) return false
  const s = String(raw).trim()
  if (!s) return false
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`)
    if (!u.hostname.endsWith('google.com')) return false
    if (u.pathname !== '/search') return false
    return u.hash.includes('lrd=')
  } catch {
    return false
  }
}

export function extractGooglePlaceId(raw: string | undefined | null): string | null {
  if (raw == null) return null
  const s = String(raw).trim()
  if (!s) return null

  const standalone = s.match(STANDALONE_PLACE_ID)
  if (standalone?.[1]) return standalone[1]

  const withProtocol = /^https?:\/\//i.test(s) ? s : `https://${s}`

  let url: URL
  try {
    url = new URL(withProtocol)
  } catch {
    const embedded = s.match(DATA_EMBEDDED)
    return embedded?.[1] ?? null
  }

  const placeIdParam = url.searchParams.get('place_id') || url.searchParams.get('query_place_id')
  if (placeIdParam) return placeIdParam.trim()

  const q = url.searchParams.get('q')
  if (q) {
    const decoded = decodeURIComponent(q).replace(/\+/g, ' ')
    const fromPrefix = decoded.match(/place_id:\s*([A-Za-z0-9_-]+)/i)
    if (fromPrefix?.[1]) return fromPrefix[1]
  }

  const fromPath = s.match(DATA_EMBEDDED)
  if (fromPath?.[1]) return fromPath[1]

  return null
}
