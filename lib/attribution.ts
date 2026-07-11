/**
 * Last-touch ad attribution for lead forms (Google Ads, Meta, UTM).
 * Persisted in sessionStorage so SPA navigations keep params from the landing URL.
 */

export const ATTRIBUTION_STORAGE_KEY = 'sf_ad_attribution'

export type StoredAttribution = {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  utmContent?: string
  gclid?: string
  fbclid?: string
  capturedAt?: string
}

export function parseAttributionFromSearch(search: string): Partial<StoredAttribution> {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  const pick = (key: string) => {
    const v = params.get(key)
    return v && v.trim() ? v.trim() : undefined
  }
  return {
    utmSource: pick('utm_source'),
    utmMedium: pick('utm_medium'),
    utmCampaign: pick('utm_campaign'),
    utmTerm: pick('utm_term'),
    utmContent: pick('utm_content'),
    gclid: pick('gclid'),
    fbclid: pick('fbclid'),
  }
}

export function mergeAttribution(
  prev: StoredAttribution | null,
  fromUrl: Partial<StoredAttribution>
): StoredAttribution {
  const next: StoredAttribution = { ...(prev ?? {}) }
  let touched = false
  const assign = <K extends keyof StoredAttribution>(key: K, value: StoredAttribution[K]) => {
    if (value != null && value !== '') {
      next[key] = value
      touched = true
    }
  }
  assign('utmSource', fromUrl.utmSource)
  assign('utmMedium', fromUrl.utmMedium)
  assign('utmCampaign', fromUrl.utmCampaign)
  assign('utmTerm', fromUrl.utmTerm)
  assign('utmContent', fromUrl.utmContent)
  assign('gclid', fromUrl.gclid)
  assign('fbclid', fromUrl.fbclid)
  if (touched) {
    next.capturedAt = new Date().toISOString()
  }
  return next
}

export function readStoredAttribution(): StoredAttribution | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredAttribution
  } catch {
    return null
  }
}

export function writeStoredAttribution(data: StoredAttribution) {
  sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(data))
}
