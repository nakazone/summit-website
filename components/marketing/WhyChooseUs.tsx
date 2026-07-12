import Link from 'next/link'
import { CheckCircle, Award, Clock, Shield } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Expert Craftsmanship',
    description: 'Certified installers with years of experience and attention to detail',
  },
  {
    icon: Clock,
    title: 'On-Time Completion',
    description: 'We respect your schedule and complete projects on time, every time',
  },
  {
    icon: Shield,
    title: 'Warranty Protected',
    description: 'All our work comes with comprehensive warranties for your peace of mind',
  },
  {
    icon: CheckCircle,
    title: 'Free Estimates',
    description: 'No obligation estimates - we make it easy to get started',
  },
]

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-secondary-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="summit-section-label mb-3 block">The Summit Difference</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              Why Choose Us?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-text-light sm:text-base">
            Experience the difference of working with flooring professionals who treat every project
            as a climb to the top.
          </p>
        </div>

        {/* Horizontal numbered items with gold dividers */}
        <div className="grid grid-cols-1 divide-y divide-secondary/40 border-y border-secondary/40 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {features.map((feature, index) => (
            <div key={index} className="group px-0 py-8 first:lg:pl-0 lg:px-8 lg:py-10">
              <div className="mb-5 flex items-baseline gap-3">
                <span className="text-4xl font-black tabular-nums text-secondary/60 transition-colors group-hover:text-secondary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-px flex-1 bg-secondary/30" aria-hidden />
              </div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-primary/10 bg-white">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-primary">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-text-light">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-b-2 border-secondary pb-1 text-base font-bold text-primary transition-colors hover:border-primary hover:text-primary-600"
          >
            Talk to Our Experts →
          </Link>
        </div>
      </div>
    </section>
  )
}
