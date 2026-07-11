import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  OPENING_HOURS_SPEC,
  SITE_PHONE_SCHEMA,
  getSiteUrl,
} from '@/lib/siteConfig'

/**
 * Homepage FlooringContractor (LocalBusiness subtype) schema with env-driven contact and social URLs.
 * Uses NEXT_PUBLIC_* and BUSINESS_* variables from .env / Vercel.
 */
export function buildHomepageFlooringContractorSchema(): Record<string, unknown> {
  const baseUrl = getSiteUrl()
  const telephone =
    process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || SITE_PHONE_SCHEMA
  const email = process.env.BUSINESS_EMAIL?.trim()
  const street =
    process.env.NEXT_PUBLIC_BUSINESS_STREET?.trim() || BUSINESS_ADDRESS.streetAddress || ''
  const postalCode =
    process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE?.trim() || BUSINESS_ADDRESS.postalCode
  const lat = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LAT || String(BUSINESS_GEO.latitude))
  const lng = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LNG || String(BUSINESS_GEO.longitude))

  const sameAs = [
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim(),
    process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim(),
    process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim(),
  ].filter(Boolean) as string[]

  const postalAddress: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: 'Denver',
    addressRegion: 'CO',
    postalCode,
    addressCountry: 'US',
  }
  if (street) {
    postalAddress.streetAddress = street
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FlooringContractor',
    name: 'Summit Flooring',
    url: baseUrl,
    telephone,
    priceRange: '$$',
    image: `${baseUrl}/og-default.jpg`,
    description:
      "Summit Flooring is Denver's trusted hardwood flooring contractor offering installation, refinishing, LVP, laminate, and water damage repair.",
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: lat,
      longitude: lng,
    },
    openingHoursSpecification: OPENING_HOURS_SPEC,
    areaServed: [
      'Denver',
      'Aurora',
      'Lakewood',
      'Arvada',
      'Westminster',
      'Englewood',
      'Littleton',
      'Centennial',
      'Parker',
      'Highlands Ranch',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '87',
      bestRating: '5',
    },
  }

  if (email) {
    schema.email = email
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs
  }

  return schema
}
