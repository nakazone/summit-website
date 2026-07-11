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
  const service = getServiceBySlug('hardwood-installation')
  if (!cityView || !service) {
    return {}
  }
  return generateSEOMetadata({
    title: `Hardwood & Engineered Floors ${cityView.name}, CO | Summit Flooring`,
    description: `Hardwood installation, sanding & refinishing in ${cityView.name}, CO. LVP & engineered options. Free estimate — Summit Flooring, Denver metro.`,
    keywords: [
      `hardwood flooring ${cityView.name}`,
      `floor refinishing ${cityView.name}`,
      `wood floor installation ${cityView.name} CO`,
    ],
    useTitleAndDescriptionAsFull: true,
    canonical: `/hardwood-flooring-${cityView.slug}`,
  })
}

export default async function HardwoodCityPage({ params }: { params: { city: string } }) {
  const cityView = await getServiceAreaCityView(params.city)
  const service = getServiceBySlug('hardwood-installation')

  if (!cityView || !service) {
    notFound()
  }

  const serviceSchema = generateServiceSchema(
    'Hardwood flooring installation and refinishing',
    cityView.name,
    'hardwood-installation'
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
              Hardwood Flooring Installation &amp; Refinishing in {cityView.name}, {cityView.state}
            </h1>
            <p className="text-xl text-text-light max-w-3xl mb-8">
              Summit Flooring installs site-finished and pre-finished hardwood, engineered flooring,
              and luxury vinyl plank throughout {cityView.name} and the greater Denver metro. Dust-aware
              sanding, durable finishes, and clear estimates for homeowners and investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
                Get Free Estimate
              </CTA>
              <a
                href={`/service-areas/${cityView.slug}`}
                className="cta-button-secondary text-lg px-8 py-4 text-center"
              >
                All services in {cityView.name}
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-primary mb-4">
                Hardwood &amp; wood flooring in {cityView.name}
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                From nail-down solid oak to floating engineered planks, we help you choose a floor
                that fits Colorado&apos;s dry climate and your subfloor. We coordinate tear-out,
                leveling, and transitions so the finished surface looks intentional in every room.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Need a refresh instead of a full replacement? Our refinishing team can sand,
                stain, and coat existing hardwood to remove wear and outdated orange tones — often in
                less time than a full remodel. Learn more about{' '}
                <Link
                  href={`/floor-refinishing-${cityView.slug}`}
                  className="text-primary font-semibold hover:underline underline-offset-2"
                >
                  hardwood floor refinishing in {cityView.name}
                </Link>
                .
              </p>

              <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">
                Why homeowners in {cityView.name} choose Summit Flooring
              </h3>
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
                    Areas we often work near {cityView.name}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    We take projects across {cityView.name} and nearby communities, including:
                  </p>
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
              Ready for new or refinished wood floors in {cityView.name}?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Call or request a free estimate — we&apos;ll recommend options for durability, style,
              and budget.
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
