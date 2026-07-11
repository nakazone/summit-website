import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServiceBySlug } from '@/data/services'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { generateServiceSchema, generateFAQSchema } from '@/lib/schema'
import { getServiceAreaCityView, getServiceAreaStaticSlugs } from '@/lib/serviceAreaCity'
import { CTA } from '@/components/ui/CTA'
import { CheckCircle } from 'lucide-react'

export async function generateStaticParams() {
  return getServiceAreaStaticSlugs().map(({ slug }) => ({ city: slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { city: string }
}): Promise<Metadata> {
  const cityView = await getServiceAreaCityView(params.city)
  const service = getServiceBySlug('epoxy-flooring')
  if (!cityView || !service) {
    return {}
  }
  return generateSEOMetadata({
    title: `Epoxy Garage & Commercial Floors ${cityView.name}, CO`,
    description: `Durable epoxy floor coatings in ${cityView.name}, CO — garages, basements, and commercial spaces. Summit Flooring serves the Denver metro. Free estimate.`,
    keywords: [
      `epoxy flooring ${cityView.name}`,
      `garage floor coating ${cityView.name}`,
      `epoxy contractor ${cityView.name} CO`,
    ],
    useTitleAndDescriptionAsFull: true,
    canonical: `/epoxy-flooring-${cityView.slug}`,
  })
}

export default async function EpoxyCityPage({ params }: { params: { city: string } }) {
  const cityView = await getServiceAreaCityView(params.city)
  const service = getServiceBySlug('epoxy-flooring')

  if (!cityView || !service) {
    notFound()
  }

  const serviceSchema = generateServiceSchema(
    'Epoxy flooring installation',
    cityView.name,
    'epoxy-flooring'
  )
  const faqs = typeof service.faqs === 'string' ? JSON.parse(service.faqs || '[]') : (service.faqs ?? [])
  const faqSchema = generateFAQSchema(Array.isArray(faqs) ? faqs : [])
  const benefitsList: string[] =
    typeof service.benefits === 'string'
      ? JSON.parse(service.benefits || '[]')
      : (service.benefits ?? [])

  let neighborhoodsList: string[] = []
  try {
    const parsed = JSON.parse(cityView.neighborhoods || '[]')
    neighborhoodsList = Array.isArray(parsed) ? parsed : []
  } catch {
    neighborhoodsList = []
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-white">
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4 text-balance">
              Epoxy Flooring Installation in {cityView.name}, {cityView.state}
            </h1>
            <p className="text-xl text-text-light max-w-3xl mb-8">
              High-performance epoxy coatings for garages, workshops, and light commercial spaces in{' '}
              {cityView.name}. Summit Flooring serves the Denver metropolitan area with prep, primer,
              and top coats built for Colorado traffic and temperature swings.
            </p>
            <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
              Get Free Estimate
            </CTA>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-primary mb-4">
                Epoxy coating services in {cityView.name}
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Epoxy adds a seamless, easy-to-clean surface that resists oil, chemicals, and
                abrasion — ideal when you want more than bare concrete. We assess moisture, cracks,
                and flatness before recommending a system that will bond and wear well.
              </p>

              <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 not-prose">
                {benefitsList.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              {neighborhoodsList.length > 0 && (
                <>
                  <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">
                    Serving {cityView.name} neighborhoods
                  </h3>
                  <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-8 not-prose">
                    {neighborhoodsList.map((neighborhood) => (
                      <li key={neighborhood} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary-600" />
                        <span className="text-gray-700">{neighborhood}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-primary-50 border-t border-gray-100">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Plan your {cityView.name} epoxy project
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Tell us about your slab and how you use the space — we&apos;ll recommend a coating
              schedule and finish.
            </p>
            <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
              Get Free Estimate
            </CTA>
          </div>
        </section>
      </div>
    </>
  )
}
