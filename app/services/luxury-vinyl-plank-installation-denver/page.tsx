import type { Metadata } from 'next'
import { DenverSeoServicePage } from '@/components/marketing/DenverSeoServicePage'
import { DENVER_SERVICE_PAGES_BY_SLUG } from '@/lib/denverServicePageConfig'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

const config = DENVER_SERVICE_PAGES_BY_SLUG['luxury-vinyl-plank-installation-denver']

export const metadata: Metadata = generateSEOMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  canonical: `/services/${config.slug}`,
  useTitleAndDescriptionAsFull: true,
})

export default function Page() {
  return <DenverSeoServicePage config={config} />
}
