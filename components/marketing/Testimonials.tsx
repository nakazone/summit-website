'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Peter',
    city: 'Denver metro, CO',
    rating: 5,
    text: 'Michael and his crew are real pros. They matched darker oak hardwood to existing LVP on the stairs — the house looks like a totally different home. On time, responsive, and they brought sample colors right to the job site.',
    service: 'Hardwood + LVP',
  },
  {
    id: 2,
    name: "Michael O'Connor",
    city: 'Denver, CO',
    rating: 5,
    text: 'Summit Flooring provided exceptional service — professional, punctual, and thorough. The workmanship was outstanding and pricing was transparent and fair. I would confidently recommend them to anyone seeking superior flooring services.',
    service: 'Full service',
  },
  {
    id: 3,
    name: 'Joseph Leonard',
    city: 'Denver, CO',
    rating: 5,
    text: "From start to finish, Summit Flooring are the best at what they do. Passionate, professional, and they know exactly how to bring hardwood floors back to life. You will not be disappointed.",
    service: 'Hardwood refinishing',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const total = testimonials.length

  const go = useCallback(
    (dir: -1 | 1) => {
      setActive((i) => (i + dir + total) % total)
    },
    [total],
  )

  const current = testimonials[active]

  return (
    <section className="relative bg-primary py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="summit-section-label mb-4 block text-secondary">Client Voices</span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              What Our Customers Say
            </h2>
            <div className="summit-accent-line mt-5 bg-secondary" />
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              Real reviews from Denver-area homeowners — hardwood, refinishing, and LVP projects.
            </p>
            <Link
              href="/reviews"
              className="mt-8 inline-block border border-secondary/40 px-4 py-3 transition-colors hover:border-secondary hover:bg-secondary/10"
            >
              <div className="flex items-center gap-1 text-secondary text-sm font-bold tracking-wider">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
                ))}
                <span className="ml-1">Google Reviews</span>
              </div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/70">
                Hardwood Flooring Specialists
              </div>
            </Link>

            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-secondary hover:text-secondary"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-secondary hover:text-secondary"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="ml-2 text-sm tabular-nums text-white/50">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-8">
            <span className="summit-quote-mark absolute -left-2 -top-6 select-none" aria-hidden>
              &ldquo;
            </span>
            <blockquote className="relative pt-8">
              <p className="font-serif text-2xl font-light italic leading-relaxed text-white/95 sm:text-3xl lg:text-[2rem] lg:leading-snug">
                {current.text}
              </p>
              <footer className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-lg font-bold text-white">{current.name}</div>
                  <div className="text-sm text-white/55">{current.city}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    {current.service}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
              </footer>
            </blockquote>

            <div className="mt-8 flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-1 transition-all duration-300 ${
                    i === active ? 'w-8 bg-secondary' : 'w-4 bg-white/25 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/reviews" className="cta-button-secondary cta-button-sm inline-flex border-white/20 bg-transparent text-white hover:border-secondary hover:bg-secondary/10">
            Read More Reviews →
          </Link>
        </div>
      </div>
    </section>
  )
}
