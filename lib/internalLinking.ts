/**
 * Canonical internal links for Section 8 — service areas, Denver services, portfolio → service/location URLs.
 */

import {
  LOCATION_CITY_SLUGS,
  LOCATION_DATA,
  type LocationCitySlug,
} from '@/lib/locationData'
import { DENVER_SERVICE_LINKS } from '@/lib/denverServicePageConfig'

/** All 10 metro city pages under /locations/[slug]. */
export const ALL_SERVICE_AREA_LOCATION_LINKS = LOCATION_CITY_SLUGS.map((slug) => ({
  slug,
  name: LOCATION_DATA[slug].name,
  href: `/locations/${slug}` as const,
}))

export { DENVER_SERVICE_LINKS }

/** Company / resource links for footer “Company” column. */
export const FOOTER_COMPANY_LINKS = [
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Blog', href: '/blog' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Warranty', href: '/warranty' },
  { name: 'Locations', href: '/locations' },
  { name: 'Service areas', href: '/service-areas' },
  { name: 'Free estimate', href: '/free-estimate' },
] as const

/** Portfolio `serviceType` string → primary Denver SEO service URL (fallback: undefined). */
export const PORTFOLIO_SERVICE_TYPE_TO_HREF: Record<string, string> = {
  'Hardwood Refinishing': '/services/hardwood-floor-refinishing-denver',
  'Hardwood Installation': '/services/hardwood-floor-installation-denver',
  'Water Damage Services': '/services/water-damage-floor-repair-denver',
  Stairs: '/services/custom-stair-installation-denver',
  'Screen and Coat': '/services/hardwood-floor-refinishing-denver',
  'Extend Existing Hardwood': '/services/hardwood-floor-installation-denver',
  'Self Leveling': '/services/hardwood-floor-installation-denver',
}

export function portfolioCityHref(citySlug: string): string {
  if (LOCATION_CITY_SLUGS.includes(citySlug as LocationCitySlug)) {
    return `/locations/${citySlug}`
  }
  return `/service-areas/${citySlug}`
}

export function portfolioServiceHref(serviceType: string): string | undefined {
  return PORTFOLIO_SERVICE_TYPE_TO_HREF[serviceType]
}
