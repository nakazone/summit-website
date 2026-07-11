/**
 * Index of Denver metro location pages for local SEO internal linking.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { LOCATION_CITY_SLUGS, LOCATION_DATA } from '@/lib/locationData'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Flooring Service Areas | Denver Metro | Summit Flooring',
  description:
    'Summit Flooring installs and refinishes hardwood, LVP, and laminate across Denver, Aurora, Lakewood, Arvada, Westminster, and more Front Range communities.',
  canonical: '/locations',
})

export default function LocationsIndexPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-gray-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary sm:text-5xl">Denver metro service areas</h1>
          <p className="mt-4 max-w-3xl text-lg text-gray-600">
            Explore city pages for hardwood installation, refinishing, LVP, laminate, water damage repair,
            and stairs. Each page includes local context and quick links to our core services.
          </p>
        </div>
      </section>

      <section className="py-14 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOCATION_CITY_SLUGS.map((slug) => {
              const c = LOCATION_DATA[slug]
              return (
                <Link
                  key={slug}
                  href={`/locations/${slug}`}
                  className="group rounded-xl border border-gray-100 bg-bg-light p-6 shadow-sm transition hover:border-primary/25 hover:shadow-md"
                >
                  <h2 className="text-xl font-bold text-primary group-hover:text-primary-600">
                    {c.name}, CO
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">{c.county}</p>
                  <p className="mt-3 line-clamp-3 text-sm text-gray-600">{c.description}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary group-hover:underline">
                    View {c.name} →
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
