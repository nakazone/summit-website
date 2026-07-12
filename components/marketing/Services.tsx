import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { menuServices } from '@/data/menuServices'
import { getHomeServiceIcon } from '@/data/homeServiceIcons'

export function Services() {
  const featured = menuServices.slice(0, 2)
  const rest = menuServices.slice(2)

  return (
    <section className="relative bg-primary py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-xl">
          <span className="summit-section-label mb-4 block text-secondary">What We Do</span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Our Flooring Services
          </h2>
          <div className="summit-accent-line mt-5 bg-secondary" />
          <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg">
            Expert installation and services for all your flooring needs — from refinishing classics
            to modern waterproof options.
          </p>
        </div>

        <div className="space-y-0 border-t border-white/10">
          {featured.map((service, idx) => {
            const slug = service.href.replace('/services/', '')
            const Icon = getHomeServiceIcon(slug)
            return (
              <Link
                key={service.href}
                href={service.href}
                className={`group flex flex-col gap-6 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.04] sm:flex-row sm:items-center sm:gap-10 sm:py-10 ${
                  idx === 1 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-secondary/40 bg-secondary/10 transition-colors group-hover:border-secondary group-hover:bg-secondary/20">
                  <Icon className="h-7 w-7 text-secondary" strokeWidth={1.75} />
                </div>
                <div className="flex-1">
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                    {idx === 0 ? 'Most Requested' : 'Also Popular'}
                  </div>
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-secondary sm:text-2xl">
                    {service.name}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/65">
                    {service.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-secondary transition-transform group-hover:translate-x-1">
                  Explore <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((service) => {
            const slug = service.href.replace('/services/', '')
            const Icon = getHomeServiceIcon(slug)
            return (
              <Link key={service.href} href={service.href} className="group summit-service-card">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-secondary" strokeWidth={1.75} />
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition-colors group-hover:text-secondary" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-secondary">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{service.shortDescription}</p>
              </Link>
            )
          })}
        </div>

        <div className="mt-14 flex items-center gap-6">
          <Link href="/services" className="cta-button cta-button-sm text-sm">
            View All Services
          </Link>
          <span className="hidden h-px flex-1 bg-white/10 sm:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}
