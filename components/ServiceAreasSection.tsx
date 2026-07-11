import Link from 'next/link'
import { ALL_SERVICE_AREA_LOCATION_LINKS } from '@/lib/internalLinking'

/**
 * Standard “Service areas” block for service pages — all 10 /locations/[city] links.
 */
export function ServiceAreasSection() {
  return (
    <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-primary sm:text-4xl">Service areas</h2>
        <p className="mt-2 max-w-3xl text-gray-600">
          We serve homeowners across the Denver metro. Explore local flooring pages:
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {ALL_SERVICE_AREA_LOCATION_LINKS.map((c) => (
            <li key={c.slug}>
              <Link
                href={c.href}
                className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition hover:border-primary/40 hover:bg-primary/10"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
