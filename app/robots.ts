import { MetadataRoute } from 'next'

/**
 * Crawl rules and sitemap URL for search engines.
 * Sitemap host comes from NEXT_PUBLIC_SITE_URL (falls back for local dev).
 */
export default function robots(): MetadataRoute.Robots {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${base}/sitemap.xml`,
  }
}
