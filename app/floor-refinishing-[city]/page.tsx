import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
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
  if (!cityView) {
    return {}
  }
  return generateSEOMetadata({
    title: `Floor Refinishing ${cityView.name}, CO | Summit Flooring`,
    description: `Dust-controlled hardwood refinishing in ${cityView.name}, CO. Sand, stain & durable finishes. Denver metro crew. Free estimate — Summit Flooring.`,
    keywords: [
      `floor refinishing ${cityView.name}`,
      `hardwood refinishing ${cityView.name} CO`,
      `wood floor sanding ${cityView.name}`,
    ],
    useTitleAndDescriptionAsFull: true,
    canonical: `/floor-refinishing-${cityView.slug}`,
  })
}

export default async function FloorRefinishingCityPage({ params }: { params: { city: string } }) {
  const cityView = await getServiceAreaCityView(params.city)
  const service = getServiceBySlug('hardwood-refinishing')

  if (!cityView || !service) {
    notFound()
  }

  const serviceSchema = generateServiceSchema(
    'Hardwood floor refinishing and restoration',
    cityView.name,
    'hardwood-refinishing'
  )
  const faqs = typeof service.faqs === 'string' ? JSON.parse(service.faqs || '[]') : (service.faqs ?? [])
  const faqSchema = generateFAQSchema(Array.isArray(faqs) ? faqs : [])
  const benefitsList: string[] = Array.isArray(service.benefits)
    ? service.benefits
    : typeof service.benefits === 'string'
      ? JSON.parse(service.benefits || '[]')
      : []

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
              Hardwood Floor Refinishing in {cityView.name}, {cityView.state}
            </h1>
            <p className="text-xl text-text-light max-w-3xl mb-8">
              Summit Flooring restores worn or dated hardwood with dust-controlled sanding, repair prep,
              custom stain options, and commercial-grade finishes. Serving {cityView.name} and the wider
              Denver metro for homeowners and rental investors who want lasting results without full
              replacement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
                Get Free Estimate
              </CTA>
              <Link
                href={`/hardwood-flooring-${cityView.slug}`}
                className="cta-button-secondary text-lg px-8 py-4 text-center"
              >
                New hardwood installs in {cityView.name}
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-primary mb-4">
                When refinishing makes sense in {cityView.name}
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Colorado&apos;s dry climate and seasonal swings stress wood floors. If boards are
                structurally sound but the surface looks scratched, cloudy, or stuck in an outdated
                stain, refinishing strips old finish, smooths imperfections, and lets you modernize
                color—often for less disruption and cost than tear-out and new material.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                We inspect thickness, movement, pet damage, and high-moisture areas before recommending
                a scope. Some engineered products have limited wear layers; we&apos;ll tell you honestly
                if refinish, repair, or replacement is the safer long-term choice.
              </p>

              <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">
                What you can expect from our crew
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 not-prose">
                {benefitsList.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <p className="text-lg text-gray-700 mb-6">
                Need a{' '}
                <Link href={`/flooring-installer-${cityView.slug}`} className="text-primary font-semibold hover:underline">
                  flooring installer in {cityView.name}
                </Link>{' '}
                for LVP or new wood instead? We coordinate installs and refinishing so transitions,
                trim, and schedules stay aligned.
              </p>

              {neighborhoodsList.length > 0 && (
                <>
                  <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">
                    Neighborhoods we often serve near {cityView.name}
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
              Book a refinishing estimate in {cityView.name}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Share photos, square footage, and your ZIP—we&apos;ll confirm service area and next steps.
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
