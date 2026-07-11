/**
 * When a resolved Maps URL uses hex feature ids (!1s0x…:0x…) instead of ChIJ…,
 * use Find Place From Text (same Places API key) to obtain a canonical place_id.
 */

const FIND_PLACE_URL = 'https://maps.googleapis.com/maps/api/place/findplacefromtext/json'

/** e.g. /place/Senior+Floors/… → "Summit Flooring" */
export function extractPlaceLabelFromGoogleMapsUrl(url: string): string | null {
  try {
    const u = new URL(url)
    const m = u.pathname.match(/\/place\/([^/@]+)/)
    if (!m?.[1]) return null
    const label = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim()
    return label || null
  } catch {
    return null
  }
}

/** Optional @lat,lng from /place/…/@39.67,-104.89,… */
export function extractLatLngFromGoogleMapsUrl(url: string): { lat: string; lng: string } | null {
  const m = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
  if (!m?.[1] || !m?.[2]) return null
  return { lat: m[1], lng: m[2] }
}

export type FindPlaceLocationBias =
  | { kind: 'point'; lat: number; lng: number }
  | { kind: 'circle'; lat: number; lng: number; radiusMeters: number }

/** Generic Find Place From Text (e.g. branded fallback when env has no parseable Place ID). */
export async function findPlaceIdFromFreeTextQuery(
  apiKey: string,
  input: string,
  bias?: FindPlaceLocationBias,
): Promise<string | null> {
  const trimmed = input.trim()
  if (!trimmed) return null

  const params = new URLSearchParams({
    input: trimmed,
    inputtype: 'textquery',
    fields: 'place_id',
    key: apiKey.trim(),
  })

  if (bias?.kind === 'point') {
    params.set('locationbias', `point:${bias.lat},${bias.lng}`)
  } else if (bias?.kind === 'circle') {
    params.set('locationbias', `circle:${bias.radiusMeters}@${bias.lat},${bias.lng}`)
  }

  try {
    const res = await fetch(`${FIND_PLACE_URL}?${params.toString()}`, {
      cache: 'no-store',
    })
    const data = (await res.json()) as {
      status?: string
      candidates?: Array<{ place_id?: string }>
    }
    if (data.status !== 'OK' || !data.candidates?.length) return null
    const pid = data.candidates[0]?.place_id
    return typeof pid === 'string' && pid.length > 0 ? pid : null
  } catch {
    return null
  }
}

export async function findPlaceIdFromMapsExpandedUrl(expandedUrl: string, apiKey: string): Promise<string | null> {
  const label = extractPlaceLabelFromGoogleMapsUrl(expandedUrl)
  if (!label) return null

  const coords = extractLatLngFromGoogleMapsUrl(expandedUrl)
  /** Disambiguate common business names when we have a map pin. */
  const input = coords ? `${label} Denver Colorado` : label

  const params = new URLSearchParams({
    input,
    inputtype: 'textquery',
    fields: 'place_id',
    key: apiKey,
  })

  if (coords) {
    params.set('locationbias', `point:${coords.lat},${coords.lng}`)
  }

  try {
    const res = await fetch(`${FIND_PLACE_URL}?${params.toString()}`, {
      cache: 'no-store',
    })
    const data = (await res.json()) as {
      status?: string
      candidates?: Array<{ place_id?: string }>
    }
    if (data.status !== 'OK' || !data.candidates?.length) return null
    const pid = data.candidates[0]?.place_id
    return typeof pid === 'string' && pid.length > 0 ? pid : null
  } catch {
    return null
  }
}
