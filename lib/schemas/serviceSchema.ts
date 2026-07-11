import { getSiteUrl } from '@/lib/siteConfig'

export type DenverServiceSchemaInput = {
  /** Display name of the service, e.g. "Hardwood Installation" */
  serviceName: string
  /** Short marketing description for search snippets */
  description: string
  serviceSlug: string
}

/**
 * Service JSON-LD aligned with Denver, CO landing pages (provider + Colorado area).
 */
export function buildDenverServiceSchema(input: DenverServiceSchemaInput): Record<string, unknown> {
  const baseUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: input.serviceName,
    name: `${input.serviceName} in Denver, CO`,
    description: input.description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Summit Flooring',
      url: baseUrl,
    },
    areaServed: {
      '@type': 'State',
      name: 'Colorado',
    },
    url: `${baseUrl}/services/${input.serviceSlug}`,
  }
}
