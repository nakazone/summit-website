import { getSiteUrl } from '@/lib/siteConfig'

export type BreadcrumbSchemaItem = {
  name: string
  /** Site-relative path (e.g. /blog) or absolute URL */
  path: string
}

function toAbsolute(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }
  const base = getSiteUrl()
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${base}${path}`
}

/**
 * schema.org BreadcrumbList for JsonLd (all items should include resolvable URLs).
 */
export function buildBreadcrumbListSchema(items: BreadcrumbSchemaItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: toAbsolute(item.path),
    })),
  }
}
