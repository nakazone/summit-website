'use client'

import { useState, useCallback } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    city: 'Denver, CO',
    rating: 5,
    text: 'Amazing work! Our hardwood floors look brand new. The team was professional, clean, and completed the job on time. Highly recommend!',
    service: 'Hardwood Flooring',
  },
  {
    id: 2,
    name: 'Michael Chen',
    city: 'Aurora, CO',
    rating: 5,
    text: "Installed LVP throughout our entire home. The quality is outstanding and the installation was flawless. Couldn't be happier!",
    service: 'Vinyl Flooring',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    city: 'Lakewood, CO',
    rating: 5,
    text: "Epoxy floor in our garage exceeded expectations. It's been a year and it still looks perfect. Great value for the money.",
    service: 'Epoxy Flooring',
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
          {/* Left: header + nav */}
          <div className="lg:col-span-4">
            <span className="summit-section-label mb-4 block text-secondary">Client Voices</span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              What Our Customers Say
            </h2>
            <div className="summit-accent-line mt-5 bg-secondary" />
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              Don&apos;t just take our word for it — hear from homeowners across the Denver metro.
            </p>
            <a
              href="/reviews"
              className="mt-8 inline-block border border-secondary/40 px-4 py-3 transition-colors hover:border-secondary hover:bg-secondary/10"
            >
              <div className="text-secondary text-sm font-bold tracking-wider">★★★★★ Google Reviews</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/70">
                Hardwood Flooring Specialists
              </div>
            </a>

            {/* Carousel controls */}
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

          {/* Right: featured quote */}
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

            {/* Dot indicators */}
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

        <div className="mt-12 text-center lg:text-left">
          <a
            href="/reviews"
            className="inline-flex items-center gap-1 border-b border-secondary/60 pb-0.5 text-sm font-semibold text-secondary transition-colors hover:border-secondary hover:text-secondary-100"
          >
            Read More Reviews →
          </a>
        </div>
      </div>
    </section>
  )
}
