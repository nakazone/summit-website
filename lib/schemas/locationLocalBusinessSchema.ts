import { getSiteUrl, SITE_PHONE_SCHEMA } from '@/lib/siteConfig'
import type { CityData } from '@/lib/locationData'

/**
 * JSON-LD LocalBusiness for a specific /locations/[city] page (addressLocality = city).
 */
export function buildLocationLocalBusinessSchema(
  slug: string,
  city: CityData,
): Record<string, unknown> {
  const baseUrl = getSiteUrl()
  const telephone = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || SITE_PHONE_SCHEMA
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `Summit Flooring — ${city.name}`,
    url: `${baseUrl}/locations/${slug}`,
    telephone,
    description: city.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.name,
      addressRegion: 'CO',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: city.lat,
      longitude: city.lng,
    },
    areaServed: {
      '@type': 'City',
      name: `${city.name}, Colorado`,
    },
  }
}
