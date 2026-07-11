import type { MetadataRoute } from 'next'

/**
 * High-priority URLs for SEO sitemap generation (Section 1 — technical foundation).
 * Merged with dynamic Prisma routes in app/sitemap.ts; duplicates keep the higher priority.
 */
export function getCoreSeoSitemapEntries(baseUrl: string, now: Date): MetadataRoute.Sitemap {
  const u = (path: string) => (path === '/' ? baseUrl : `${baseUrl}${path}`)

  return [
    { url: u('/'), lastModified: now, changeFrequency: 'daily', priority: 1 },
    {
      url: u('/services/hardwood-floor-installation-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: u('/services/hardwood-floor-refinishing-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: u('/services/luxury-vinyl-plank-installation-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: u('/services/laminate-floor-installation-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: u('/services/water-damage-floor-repair-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: u('/services/custom-stair-installation-denver'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...(
      [
        'denver',
        'aurora',
        'lakewood',
        'arvada',
        'westminster',
        'englewood',
        'littleton',
        'centennial',
        'parker',
        'highlands-ranch',
      ] as const
    ).map((slug) => ({
      url: u(`/locations/${slug}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: u('/portfolio'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: u('/reviews'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: u('/blog'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: u('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/free-estimate'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/calculator'), lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
  ]
}

/**
 * SEO core routes take precedence: same URL elsewhere in `entries` is dropped
 * so specified priority and changeFrequency match the technical SEO brief.
 */
export function applyCoreSeoOverrides(
  core: MetadataRoute.Sitemap,
  entries: MetadataRoute.Sitemap,
): MetadataRoute.Sitemap {
  const coreUrls = new Set(core.map((e) => e.url))
  const rest = entries.filter((e) => !coreUrls.has(e.url))
  return [...core, ...rest]
}
