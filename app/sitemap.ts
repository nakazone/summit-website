import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { serviceAreaMapPins } from '@/data/serviceAreaMapPins'
import { getServiceAreaStaticSlugs } from '@/lib/serviceAreaCity'
import { getBlogPostSource, getBlogSlugs } from '@/lib/blog/posts'
import { getSiteUrl } from '@/lib/siteConfig'
import { applyCoreSeoOverrides, getCoreSeoSitemapEntries } from '@/lib/sitemapCoreRoutes'

const FLOORING_SLUGS = ['site-finished-wood', 'pre-finished-wood', 'luxury-vinyl', 'laminate'] as const

function cityLandingEntries(baseUrl: string, now: Date, priority: number): MetadataRoute.Sitemap {
  const slugs = getServiceAreaStaticSlugs().map((p) => p.slug)
  const entries: MetadataRoute.Sitemap = []
  for (const slug of slugs) {
    entries.push(
      {
        url: `${baseUrl}/hardwood-flooring-${slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority,
      },
      {
        url: `${baseUrl}/epoxy-flooring-${slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: priority - 0.05,
      },
      {
        url: `${baseUrl}/floor-refinishing-${slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority,
      }
    )
  }
  return entries
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl()

  const now = new Date()

  // High-priority static pages (sempre incluídos)
  const staticEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/flooring`, lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/portfolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/service-areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/free-estimate`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/schedule-measurement`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/reviews`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/warranty`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${baseUrl}/policies`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
  ]

  // Flooring types (static)
  const flooringEntries: MetadataRoute.Sitemap = FLOORING_SLUGS.map((slug) => ({
    url: `${baseUrl}/flooring/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const out: MetadataRoute.Sitemap = [
    ...staticEntries,
    ...flooringEntries,
    ...cityLandingEntries(baseUrl, now, 0.82),
  ]

  const cityLastMod = new Map<string, Date>()
  try {
    const [services, cities, locationPages, blogPosts] = await Promise.all([
      prisma.service.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.city.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.locationPage.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    ])
    for (const c of cities) {
      cityLastMod.set(c.slug, c.updatedAt)
    }
    const serviceEntries = services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    }))
    // Canonical list: every city has /service-areas/[slug] and /flooring-installer-[slug]
    const serviceAreaCityEntries = serviceAreaMapPins.map((p) => ({
      url: `${baseUrl}/service-areas/${p.slug}`,
      lastModified: cityLastMod.get(p.slug) ?? now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }))
    const installerCityEntries = serviceAreaMapPins.map((p) => ({
      url: `${baseUrl}/flooring-installer-${p.slug}`,
      lastModified: cityLastMod.get(p.slug) ?? now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
    const locationEntries = locationPages.map((p) => ({
      url: `${baseUrl}/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
    const mdxSlugs = new Set(getBlogSlugs())
    const mdxBlogEntries = getBlogSlugs().map((slug) => {
      const src = getBlogPostSource(slug)
      return {
        url: `${baseUrl}/blog/${slug}`,
        lastModified: src ? new Date(src.frontmatter.publishedDate) : now,
        changeFrequency: 'weekly' as const,
        priority: 0.72,
      }
    })
    const blogEntries = blogPosts
      .filter((p) => !mdxSlugs.has(p.slug))
      .map((p) => ({
        url: `${baseUrl}/blog/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
    out.push(
      ...serviceEntries,
      ...serviceAreaCityEntries,
      ...installerCityEntries,
      ...locationEntries,
      ...mdxBlogEntries,
      ...blogEntries,
    )
  } catch {
    const mdxBlogFallback = getBlogSlugs().map((slug) => {
      const src = getBlogPostSource(slug)
      return {
        url: `${baseUrl}/blog/${slug}`,
        lastModified: src ? new Date(src.frontmatter.publishedDate) : now,
        changeFrequency: 'weekly' as const,
        priority: 0.72,
      }
    })
    out.push(
      ...mdxBlogFallback,
      ...serviceAreaMapPins.map((p) => ({
        url: `${baseUrl}/service-areas/${p.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      })),
      ...serviceAreaMapPins.map((p) => ({
        url: `${baseUrl}/flooring-installer-${p.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
    )
  }

  return applyCoreSeoOverrides(getCoreSeoSitemapEntries(baseUrl, now), out)
}
