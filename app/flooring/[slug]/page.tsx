import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { FlooringPremiumShell } from '@/components/flooring/FlooringPremiumShell'
import { LaminateContent } from '@/components/flooring/LaminateContent'
import { LuxuryVinylContent } from '@/components/flooring/LuxuryVinylContent'
import { PreFinishedWoodContent } from '@/components/flooring/PreFinishedWoodContent'
import { laminateFaqs, laminateSeo } from '@/data/laminateFlooringPage'
import { luxuryVinylFaqs, luxuryVinylSeo } from '@/data/luxuryVinylFlooringPage'
import { preFinishedFaqs, preFinishedSeo } from '@/data/preFinishedWoodFlooringPage'

const FLOORING_PAGES: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  'pre-finished-wood': {
    title: 'Pre-Finished Wood',
    description:
      'Pre-finished wood flooring arrives ready to install with a factory-applied finish. Durable, consistent, and faster installation. Explore our pre-finished options.',
    keywords: ['pre-finished wood', 'pre-finished hardwood', 'factory-finished flooring'],
  },
  'luxury-vinyl': {
    title: 'Luxury Vinyl',
    description:
      'Luxury vinyl plank (LVP) and luxury vinyl tile (LVT) offer waterproof, durable, and stylish flooring. Perfect for any room. See our luxury vinyl collection.',
    keywords: ['luxury vinyl', 'LVP', 'LVT', 'luxury vinyl plank', 'waterproof flooring'],
  },
  laminate: {
    title: 'Laminate',
    description:
      'Laminate flooring delivers the look of wood or tile at an affordable price. Durable, easy to maintain, and available in a wide range of styles.',
    keywords: ['laminate flooring', 'laminate wood look', 'affordable flooring'],
  },
}

const validSlugs = Object.keys(FLOORING_PAGES)

export async function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const page = FLOORING_PAGES[params.slug]
  if (!page) return {}
  if (params.slug === 'pre-finished-wood') {
    return generateSEOMetadata({
      title: preFinishedSeo.title,
      description: preFinishedSeo.description,
      keywords: preFinishedSeo.keywords,
      canonical: `/flooring/${params.slug}`,
    })
  }
  if (params.slug === 'luxury-vinyl') {
    return generateSEOMetadata({
      title: luxuryVinylSeo.title,
      description: luxuryVinylSeo.description,
      keywords: luxuryVinylSeo.keywords,
      canonical: `/flooring/${params.slug}`,
    })
  }
  if (params.slug === 'laminate') {
    return generateSEOMetadata({
      title: laminateSeo.title,
      description: laminateSeo.description,
      keywords: laminateSeo.keywords,
      canonical: `/flooring/${params.slug}`,
    })
  }
  return generateSEOMetadata({
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    canonical: `/flooring/${params.slug}`,
  })
}

export default async function FlooringTypePage({
  params,
}: {
  params: { slug: string }
}) {
  const page = FLOORING_PAGES[params.slug]
  if (!page) notFound()

  if (params.slug === 'pre-finished-wood') {
    return (
      <FlooringPremiumShell faqs={preFinishedFaqs} flooringPageTitle={page.title} slug={params.slug}>
        <PreFinishedWoodContent />
      </FlooringPremiumShell>
    )
  }

  if (params.slug === 'luxury-vinyl') {
    return (
      <FlooringPremiumShell faqs={luxuryVinylFaqs} flooringPageTitle={page.title} slug={params.slug}>
        <LuxuryVinylContent />
      </FlooringPremiumShell>
    )
  }

  if (params.slug === 'laminate') {
    return (
      <FlooringPremiumShell faqs={laminateFaqs} flooringPageTitle={page.title} slug={params.slug}>
        <LaminateContent />
      </FlooringPremiumShell>
    )
  }

  return (
    <div className="bg-white">
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4">
            {page.title}
          </h1>
          <p className="text-xl text-text-light max-w-3xl">
            {page.description}
          </p>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto prose prose-lg text-text-light">
            <p>
              Content for {page.title} can be added here. Contact us for more
              information or a free estimate.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Link
              href="/flooring"
              className="text-primary font-medium hover:underline"
            >
              ← Back to Flooring Types
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
