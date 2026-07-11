import { getSiteUrl, SITE_NAME } from '@/lib/siteConfig'

export type BlogPostingFrontmatter = {
  headline: string
  description: string
  author: string
  datePublished: string
  dateModified?: string
  /** Absolute URL or site-relative path to hero/featured image */
  image?: string | null
  /** Canonical article URL path (e.g. /blog/my-post) or full URL */
  urlPathOrAbsolute: string
}

function toAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${baseUrl}${path}`
}

/**
 * BlogPosting JSON-LD for article pages (headline, dates, author, publisher Organization + logo).
 */
export function buildBlogPostingSchema(input: BlogPostingFrontmatter): Record<string, unknown> {
  const baseUrl = getSiteUrl()
  const articleUrl = toAbsoluteUrl(baseUrl, input.urlPathOrAbsolute)
  const logoUrl = `${baseUrl}/assets/logoSummitFlooring.png`
  const imageUrl = input.image ? toAbsoluteUrl(baseUrl, input.image) : `${baseUrl}/og-default.jpg`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.headline,
    description: input.description,
    author: {
      '@type': 'Person',
      name: input.author,
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    image: imageUrl,
    url: articleUrl,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
      },
    },
  }
}
