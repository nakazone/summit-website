/**
 * Short Maps links (maps.app.goo.gl, goo.gl) redirect to a long URL that usually
 * contains the Place ID (!1sChIJ…). Resolve redirect server-side for Places API.
 */

function isShortMapsHostname(host: string): boolean {
  return host === 'maps.app.goo.gl' || host === 'goo.gl' || host === 'www.goo.gl'
}

export function looksLikeShortGoogleMapsLink(raw: string | undefined | null): boolean {
  if (!raw?.trim()) return false
  const s = raw.trim()
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`)
    return isShortMapsHostname(u.hostname)
  } catch {
    return false
  }
}

/**
 * Follow redirects and return the final URL (e.g. long google.com/maps/...).
 * Returns null on failure or if the input is not a recognized short host.
 */
export async function expandGoogleMapsShareLink(raw: string): Promise<string | null> {
  const s = raw.trim()
  if (!s || !looksLikeShortGoogleMapsLink(s)) return null

  const url = /^https?:\/\//i.test(s) ? s : `https://${s}`

  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'SummitFlooringWebsite/1.0 (place-id-resolve)',
      },
      signal: AbortSignal.timeout(12000),
      cache: 'no-store',
    })
    if (!res.ok) return null
    const finalUrl = res.url
    if (!finalUrl || finalUrl === url) return null
    return finalUrl
  } catch {
    return null
  }
}
