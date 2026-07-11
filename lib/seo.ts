import { Metadata } from 'next'
import {
  DEFAULT_OG_IMAGE_PATH,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/siteConfig'

const SITE_URL = getSiteUrl()

/** Default OG image path (absolute URL for social sharing). */
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`

/** Google typically displays ~50–60 chars for titles; keep a safe margin. */
export function clampTitle(title: string, max = 58): string {
  const t = title.trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > 35 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…'
}

/** Meta descriptions ~150–155 chars in SERP. */
export function clampDescription(description: string, max = 155): string {
  const d = description.trim().replace(/\s+/g, ' ')
  if (d.length <= max) return d
  const cut = d.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…'
}

export interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  city?: string
  service?: string
  /** Canonical URL path (e.g. /services/hardwood-refinishing). Will be resolved with metadataBase. */
  canonical?: string
  /** Absolute URL or path for Open Graph / Twitter image. Defaults to site logo. */
  image?: string
  noindex?: boolean
  /**
   * When true, `title` and `description` are used as-is (no extra " in {city} | …" / "Serving {city}…" suffix).
   * Use when the title already includes the location (e.g. city service-area pages).
   */
  useTitleAndDescriptionAsFull?: boolean
  /** Set false to skip clamping (rare). */
  clampLengths?: boolean
}

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    city,
    service,
    canonical,
    image,
    noindex = false,
    useTitleAndDescriptionAsFull = false,
    clampLengths = true,
  } = config

  let fullTitle = useTitleAndDescriptionAsFull
    ? title
    : city
      ? `${title} in ${city} | ${SITE_NAME}`
      : service
        ? `${title} | ${service} | ${SITE_NAME}`
        : `${title} | ${SITE_NAME}`

  let fullDescription = useTitleAndDescriptionAsFull
    ? description
    : city
      ? `${description} Serving ${city} and surrounding areas. Call ${SITE_NAME} for a free estimate.`
      : description

  if (clampLengths) {
    fullTitle = clampTitle(fullTitle)
    fullDescription = clampDescription(fullDescription)
  }

  const fullKeywords = [
    ...keywords,
    city && `${service || 'flooring'} ${city}`,
    city && `${service || 'flooring'} installation ${city}`,
    city && `${service || 'flooring'} installer ${city}`,
    city && `${service || 'flooring'} near me`,
    'Denver flooring',
    'Colorado flooring contractor',
    'free estimate',
  ].filter(Boolean) as string[]

  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${SITE_URL}${canonical.startsWith('/') ? '' : '/'}${canonical}`
    : undefined
  const imageUrl = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
    : DEFAULT_OG_IMAGE

  return {
    // Avoid layout `title.template` appending the brand twice — titles are already fully composed.
    title: { absolute: fullTitle },
    description: fullDescription,
    keywords: fullKeywords.join(', '),
    alternates: {
      canonical: canonical || undefined,
    },
    robots: {
      index: !noindex,
      follow: !noindex,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${fullTitle}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [imageUrl],
    },
  }
}
