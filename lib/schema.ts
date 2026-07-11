import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  DEFAULT_OG_IMAGE_PATH,
  getSiteUrl,
  OPENING_HOURS_SPEC,
  SERVICE_AREA_DESCRIPTION,
  SERVICE_RADIUS_METERS,
  SITE_NAME,
  SITE_PHONE_SCHEMA,
} from '@/lib/siteConfig'

export interface LocalBusinessSchema {
  '@context': string
  '@type': string | string[]
  name: string
  image?: string
  '@id'?: string
  url?: string
  telephone: string
  priceRange?: string
  address: {
    '@type': string
    streetAddress?: string
    addressLocality: string
    addressRegion: string
    postalCode: string
    addressCountry: string
  }
  geo?: {
    '@type': string
    latitude: number
    longitude: number
  }
  areaServed?: unknown
  openingHoursSpecification?: Array<{
    '@type': string
    dayOfWeek: string | string[]
    opens: string
    closes: string
  }>
  description?: string
  aggregateRating?: {
    '@type': string
    ratingValue: string
    reviewCount: string
  }
  review?: Array<{
    '@type': string
    author: {
      '@type': string
      name: string
    }
    datePublished: string
    reviewBody: string
    reviewRating: {
      '@type': string
      ratingValue: string
    }
  }>
}

export interface ServiceSchema {
  '@context': string
  '@type': string
  serviceType: string
  provider: {
    '@type': string
    name: string
    url?: string
    telephone?: string
  }
  areaServed: {
    '@type': string
    name: string
  }
  availableChannel: {
    '@type': string
    serviceUrl: string
  }
}

export interface FAQSchema {
  '@context': string
  '@type': string
  mainEntity: Array<{
    '@type': string
    name: string
    acceptedAnswer: {
      '@type': string
      text: string
    }
  }>
}

/** Primary Denver-metro entity (homepage / sitewide). Do not invent reviews or ratings. */
export function generatePrimaryLocalBusinessSchema(): Record<string, unknown> {
  const baseUrl = getSiteUrl()
  const addr: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS_ADDRESS.addressLocality,
    addressRegion: BUSINESS_ADDRESS.addressRegion,
    postalCode: BUSINESS_ADDRESS.postalCode,
    addressCountry: BUSINESS_ADDRESS.addressCountry,
  }
  if (BUSINESS_ADDRESS.streetAddress) {
    addr.streetAddress = BUSINESS_ADDRESS.streetAddress
  }

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': `${baseUrl}/#localbusiness`,
    name: SITE_NAME,
    url: baseUrl,
    image: `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`,
    telephone: SITE_PHONE_SCHEMA,
    priceRange: '$$',
    description: SERVICE_AREA_DESCRIPTION,
    address: addr,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_GEO.latitude,
      longitude: BUSINESS_GEO.longitude,
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS_GEO.latitude,
        longitude: BUSINESS_GEO.longitude,
      },
      geoRadius: `${SERVICE_RADIUS_METERS} m`,
    },
    openingHoursSpecification: OPENING_HOURS_SPEC,
  }
}

/** City-specific landing (service area / installer pages) — locality matches page. */
export function generateLocalBusinessSchema(data: Partial<LocalBusinessSchema>): LocalBusinessSchema {
  const baseUrl = getSiteUrl()
  const name = data.name ?? SITE_NAME
  const telephone = data.telephone ?? SITE_PHONE_SCHEMA
  const locality = data.address?.addressLocality ?? BUSINESS_ADDRESS.addressLocality
  const region = data.address?.addressRegion ?? BUSINESS_ADDRESS.addressRegion
  const postal = data.address?.postalCode ?? BUSINESS_ADDRESS.postalCode
  const country = data.address?.addressCountry ?? BUSINESS_ADDRESS.addressCountry
  const street = data.address?.streetAddress ?? BUSINESS_ADDRESS.streetAddress

  const address: LocalBusinessSchema['address'] = {
    '@type': 'PostalAddress',
    addressLocality: locality,
    addressRegion: region,
    postalCode: postal,
    addressCountry: country,
  }
  if (street) {
    address.streetAddress = street
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name,
    telephone,
    url: data.url ?? baseUrl,
    image: data.image ?? `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`,
    address,
    geo: data.geo,
    openingHoursSpecification: data.openingHoursSpecification ?? OPENING_HOURS_SPEC,
    description: data.description,
    aggregateRating: data.aggregateRating,
    review: data.review,
  }
}

export function generateServiceSchema(serviceType: string, city: string, serviceSlug: string): ServiceSchema {
  const baseUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_NAME,
      url: baseUrl,
      telephone: SITE_PHONE_SCHEMA,
    },
    areaServed: {
      '@type': 'City',
      name: `${city}, Colorado`,
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${baseUrl}/services/${serviceSlug}`,
    },
  }
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): FAQSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

const SITE_URL = () => getSiteUrl()

/** WebSite + sitelinks search (points to contact / lead path, not a broken query URL). */
export function generateWebSiteSchema() {
  const url = SITE_URL()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url,
    description:
      'Hardwood installation, sanding, refinishing, LVP, and engineered flooring in Denver, Colorado and the Front Range. Free estimates.',
    publisher: { '@id': `${url}/#organization` },
    potentialAction: {
      '@type': 'ContactAction',
      target: `${url}/free-estimate`,
      name: 'Request a free flooring estimate',
    },
  }
}

export function generateOrganizationSchema() {
  const url = SITE_URL()
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${url}/#organization`,
    name: SITE_NAME,
    url,
    logo: `${url}${DEFAULT_OG_IMAGE_PATH}`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONE_SCHEMA,
      contactType: 'sales',
      areaServed: 'US-CO',
      availableLanguage: ['English'],
    },
    sameAs: [] as string[],
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  const base = SITE_URL()
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${base}${item.url.startsWith('/') ? '' : '/'}${item.url}`,
    })),
  }
}
