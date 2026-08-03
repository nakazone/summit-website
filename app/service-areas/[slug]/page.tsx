import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { generateLocalBusinessSchema } from '@/lib/schema'
import {
  getServiceAreaCityView,
  getServiceAreaStaticSlugs,
  getServiceLinksForCityPages,
} from '@/lib/serviceAreaCity'
import { portfolioCoverImage, portfolioProjects } from '@/data/portfolioProjects'
import {
  cityServiceAreaTrustPoints,
  getServiceAreaIntroParagraphs,
  resolveServiceAreaSeo,
} from '@/data/cityPageDefaults'
import { CTA } from '@/components/ui/CTA'
import { MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react'

import { SITE_PHONE_SCHEMA } from '@/lib/siteConfig'

const SCHEMA_PHONE = SITE_PHONE_SCHEMA

export async function generateStaticParams() {
  const fromPins = getServiceAreaStaticSlugs()
  try {
    const dbSlugs = await prisma.city.findMany({
      where: { published: true },
      select: { slug: true },
    })
    const map = new Map<string, { slug: string }>()
    for (const p of fromPins) {
      map.set(p.slug, p)
    }
    for (const row of dbSlugs) {
      map.set(row.slug, { slug: row.slug })
    }
    return [...map.values()]
  } catch {
    return fromPins
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const city = await getServiceAreaCityView(params.slug)

  if (!city) {
    return {}
  }

  const { title, description, keywords } = resolveServiceAreaSeo(city)

  return generateSEOMetadata({
    title,
    description,
    keywords,
    useTitleAndDescriptionAsFull: true,
    canonical: `/service-areas/${city.slug}`,
  })
}

export default async function CityServiceAreaPage({
  params,
}: {
  params: { slug: string }
}) {
  const city = await getServiceAreaCityView(params.slug)

  if (!city) {
    notFound()
  }

  let neighborhoods: string[] = []
  try {
    const parsed = JSON.parse(city.neighborhoods || '[]')
    neighborhoods = Array.isArray(parsed) ? parsed : []
  } catch {
    neighborhoods = []
  }

  const cityProjects = portfolioProjects.filter((p) => p.citySlug === city.slug)
  const introParagraphs = getServiceAreaIntroParagraphs(city.name, city.state)
  const publishedServices = await getServiceLinksForCityPages()

  const localBusinessSchema = generateLocalBusinessSchema({
    name: 'Summit Flooring',
    telephone: SCHEMA_PHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.name,
      addressRegion: city.state,
      postalCode: city.zipCode ?? '',
      addressCountry: 'US',
    },
    geo:
      city.latitude != null && city.longitude != null
        ? {
            '@type': 'GeoCoordinates',
            latitude: city.latitude,
            longitude: city.longitude,
          }
        : undefined,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <div className="bg-white">
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 text-text-light hover:text-primary transition-colors text-sm mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              All service areas
            </Link>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                  Flooring Services in {city.name}, {city.state}
                </h1>
                <p className="text-xl text-text-light">
                  We proudly serve {city.name} and nearby communities with professional flooring
                  installation, refinishing, and repair.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 pb-12 lg:pb-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12">
            <div className="prose prose-lg text-text-dark max-w-none">
              {introParagraphs.map((p) => (
                <p key={p} className="text-text-light leading-relaxed mb-5">
                  {p}
                </p>
              ))}
              {city.description?.trim() && (
                <p className="text-text-light leading-relaxed mb-6 border-l-4 border-primary/25 pl-4">
                  {city.description}
                </p>
              )}
              {city.localContent?.trim() && (
                <div
                  className="text-text-light leading-relaxed mt-6"
                  dangerouslySetInnerHTML={{ __html: city.localContent }}
                />
              )}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 py-12 lg:py-16 bg-bg-light">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl mb-3">
              Services we offer in {city.name}
            </h2>
            <p className="text-text-light mb-8 max-w-3xl">
              Explore what we do — each service page includes process details, FAQs, and ways to
              request a free estimate.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {publishedServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:border-primary/20 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold text-primary group-hover:text-primary-600">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm text-text-light line-clamp-3">{s.shortDescription}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-primary">
                    Learn more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl mb-8">
              Why homeowners choose Summit Flooring
            </h2>
            <ul className="space-y-6">
              {cityServiceAreaTrustPoints.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-primary-600 mt-0.5" aria-hidden />
                  <div>
                    <h3 className="text-lg font-semibold text-text-dark">{item.title}</h3>
                    <p className="mt-1 text-text-light leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-10">
              <Link href="/warranty" className="text-primary font-medium hover:underline">
                Read our workmanship warranty →
              </Link>
            </p>
          </div>
        </section>

        {neighborhoods.length > 0 && (
          <section className="py-12 lg:py-16 bg-bg-light border-t border-gray-100">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-primary mb-4">
                Areas we serve near {city.name}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {neighborhoods.map((name) => (
                  <li key={name}>
                    <span className="inline-block px-3 py-1.5 rounded-full bg-white border border-gray-200 text-text-dark text-sm">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="py-12 lg:py-16 border-t border-gray-100">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Projects in {city.name}
            </h2>
            {cityProjects.length > 0 ? (
              <>
                <p className="text-text-light mb-6">
                  Sample of our flooring work in this area. View the full portfolio for more.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cityProjects.map((project) => (
                    <Link
                      key={project.id}
                      href={`/portfolio?city=${project.citySlug}`}
                      className="group bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg hover:border-primary/10 transition-all"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-bg-light">
                        <Image
                          src={portfolioCoverImage(project)}
                          alt={project.title}
                          fill
                          unoptimized={/\.heic$/i.test(portfolioCoverImage(project))}
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-primary group-hover:text-primary-600 transition-colors line-clamp-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-text-light mt-1">{project.serviceType}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-text-light mb-6 max-w-2xl">
                Browse our portfolio for hardwood, vinyl, and refinishing work across Colorado —
                filters help you explore by city and service type.
              </p>
            )}
            <p className="mt-6">
              <Link href="/portfolio" className="text-primary font-medium hover:underline">
                View full portfolio →
              </Link>
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-t border-gray-100">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Get a free estimate in {city.name}
            </h2>
            <p className="text-lg text-text-light mb-8 max-w-2xl mx-auto">
              Professional hardwood refinishing, new flooring installation, and repair services.
              Contact us for a free quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
                Get Free Estimate
              </CTA>
              <CTA href="/contact" variant="secondary" className="text-lg">
                Contact Us
              </CTA>
            </div>
            <p className="mt-6 text-sm text-text-light">
              <Link
                href={`/flooring-installer-${city.slug}`}
                className="text-primary hover:underline"
              >
                Flooring installer in {city.name}
              </Link>
              {' · '}
              <Link href="/service-areas" className="text-primary hover:underline">
                View all service areas
              </Link>
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
