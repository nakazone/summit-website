'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const steps = [
  { n: '①', title: 'Request Estimate', sub: '2 minutes', body: 'Tell us your ZIP and how to reach you — we confirm we serve your area.' },
  { n: '②', title: 'In-Home Visit', sub: 'At your schedule', body: 'We review rooms, moisture, and timeline so the quote matches reality.' },
  { n: '③', title: 'Installation', sub: '4–7 days', body: 'Typical refinishing window varies by scope; we keep dust control and communication tight.' },
]

type WhatHappensNextProps = {
  /** When set (e.g. on Floor Customizer), opens quote flow instead of navigating away. */
  onScheduleClick?: () => void
}

export function WhatHappensNext({ onScheduleClick }: WhatHappensNextProps) {
  return (
    <section className="border-t border-[#e4e4e6] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-center text-3xl font-semibold text-[#151517] sm:text-4xl">
          Ready to Move Forward?
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-sm border border-[#e4e4e6] bg-[#FAFAF8] p-6 text-center"
            >
              <p className="text-2xl">{s.n}</p>
              <h3 className="mt-2 text-lg font-semibold text-[#151517]">{s.title}</h3>
              <p className="mt-1 text-sm font-semibold text-[#d6c4a8]">{s.sub}</p>
              <p className="mt-3 text-sm text-[#6B6560]">{s.body}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          {onScheduleClick ? (
            <button
              type="button"
              onClick={onScheduleClick}
              className="inline-flex rounded-sm bg-[#151517] px-8 py-3.5 text-sm font-medium tracking-wide text-white transition hover:bg-[#141416]"
            >
              Schedule Your Free Consultation
            </button>
          ) : (
            <Link
              href="/free-estimate"
              className="inline-flex rounded-sm bg-[#151517] px-8 py-3.5 text-sm font-medium tracking-wide text-white transition hover:bg-[#141416]"
            >
              Schedule Your Free Consultation
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
