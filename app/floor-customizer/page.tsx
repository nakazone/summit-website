import { Suspense } from 'react'
import { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { FloorCustomizerClient } from '@/components/floor-customizer/FloorCustomizerClient'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/siteConfig'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Floor Customizer | Design Your Hardwood Floor | Summit Flooring Denver',
  description:
    'Customize your site-finished hardwood floor: wood species, grade, stain, finish, and protection options. Get a free estimate in minutes without leaving the page. Denver, CO.',
  keywords: [
    'hardwood floor visualizer Denver',
    'DuraSeal stain picker',
    'white oak floor grades',
    'floor customizer',
  ],
  canonical: '/floor-customizer',
  useTitleAndDescriptionAsFull: true,
  image: '/assets/project2.jpg',
})

const site = getSiteUrl()

const webAppLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Floor Customizer — Summit Flooring',
  description: 'Design your perfect hardwood floor and get a free estimate without leaving the page.',
  url: `${site}/floor-customizer`,
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
}

export default function FloorCustomizerPage() {
  return (
    <>
      <JsonLd schema={webAppLd as Record<string, unknown>} />
      <Suspense fallback={<div className="min-h-screen bg-[var(--fc-background)]" />}>
        <FloorCustomizerClient />
      </Suspense>
    </>
  )
}
