/**
 * City-specific hardwood / flooring SEO landing: map embed, service links, LocalBusiness JSON-LD, lead form.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { HeroLeadForm } from '@/components/HeroLeadForm'
import {
  LOCATION_CITY_SLUGS,
  LOCATION_DATA,
  type LocationCitySlug,
} from '@/lib/locationData'
import { DENVER_SERVICE_LINKS } from '@/lib/denverServicePageConfig'
import { buildLocationLocalBusinessSchema } from '@/lib/schemas/locationLocalBusinessSchema'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return LOCATION_CITY_SLUGS.map((city) => ({ city }))
}

export async function generateMetadata({
  params,
}: {
  params: { city: string }
}): Promise<Metadata> {
  const slug = params.city as LocationCitySlug
  const data = LOCATION_DATA[slug]
  if (!data) return {}
  return generateSEOMetadata({
    title: `Hardwood Flooring in ${data.name}, CO | Summit Flooring`,
    description: `${data.name}, Colorado flooring contractor: hardwood installation, refinishing, LVP, laminate, and repairs. Free estimates from Summit Flooring.`,
    canonical: `/locations/${slug}`,
  })
}

export default function LocationCityPage({ params }: { params: { city: string } }) {
  const slug = params.city as LocationCitySlug
  const city = LOCATION_DATA[slug]
  if (!city) notFound()

  const mapSrc = `https://www.google.com/maps?q=${city.lat},${city.lng}&z=11&output=embed`
  const ld = buildLocationLocalBusinessSchema(slug, city)

  return (
    <div className="bg-white">
      <JsonLd schema={ld} />

      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { name: 'Home', path: '/' },
              { name: 'Locations', path: '/locations' },
              { name: city.name, path: `/locations/${slug}` },
            ]}
          />
        </div>
      </div>

      <section className="border-b border-gray-100 bg-bg-light py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
            Summit Flooring · {city.county}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-primary sm:text-5xl">
            Hardwood Flooring Services in {city.name}, CO
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{city.description}</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8 lg:gap-12">
          <div>
            <h2 className="text-2xl font-bold text-primary">Services We Offer in {city.name}</h2>
            <p className="mt-2 text-sm text-gray-600">
              Same expert crews and scopes as our Denver hub — tailored to {city.name} and neighboring communities.
            </p>
            <ul className="mt-6 space-y-3">
              {DENVER_SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
            <h2 className="text-xl font-bold text-primary">Request a free estimate</h2>
            <p className="mt-1 text-sm text-gray-600">We serve {city.name} and surrounding areas.</p>
            <div className="mt-4">
              <HeroLeadForm formId={`location-lead-${slug}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">Map — {city.name}, Colorado</h2>
          <iframe
            title={`Map of ${city.name}, Colorado`}
            className="mt-6 aspect-video w-full rounded-xl border-0 shadow-md"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapSrc}
            allowFullScreen
          />
        </div>
      </section>

      <section className="py-12 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">ZIP codes we often serve near {city.name}</h2>
          <p className="mt-2 text-sm text-gray-600">
            Neighborhood boundaries vary; call if you don&apos;t see your ZIP — we may still service your
            area.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {city.zipCodes.map((z) => (
              <li
                key={z}
                className="rounded-md border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-gray-800"
              >
                {z}
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/locations" className="font-medium text-primary hover:underline">
              ← All service areas
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
