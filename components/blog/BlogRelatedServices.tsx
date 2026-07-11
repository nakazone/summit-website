import Link from 'next/link'

const LINKS = [
  { href: '/services/hardwood-floor-installation-denver', label: 'Hardwood installation' },
  { href: '/services/hardwood-floor-refinishing-denver', label: 'Hardwood refinishing' },
  { href: '/services/luxury-vinyl-plank-installation-denver', label: 'LVP installation' },
  { href: '/services/laminate-floor-installation-denver', label: 'Laminate' },
  { href: '/services/water-damage-floor-repair-denver', label: 'Water damage repair' },
  { href: '/services/custom-stair-installation-denver', label: 'Custom stairs' },
] as const

export function BlogRelatedServices() {
  return (
    <section className="mt-14 border-t border-gray-200 pt-10">
      <h2 className="text-2xl font-bold text-primary">Related services</h2>
      <p className="mt-2 text-text-light">
        Explore what we offer across the Denver metro — all with free estimates.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="block rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-primary shadow-sm transition hover:border-primary/40 hover:bg-primary/5"
            >
              {label} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
