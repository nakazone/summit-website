'use client'

import { useState } from 'react'
import { CheckCircle2, ChevronDown, XCircle } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  warrantyCare,
  warrantyConditions,
  warrantyCovered,
  warrantyDisclaimer,
  warrantyFinalCta,
  warrantyHero,
  warrantyOverview,
  warrantyTrust,
} from '@/data/warrantyPage'

const TEL_HREF = 'tel:+17207519813'

export function WarrantyContent() {
  const h = warrantyHero
  const [exclusionsOpen, setExclusionsOpen] = useState(false)
  const [disclaimerOpen, setDisclaimerOpen] = useState(false)

  return (
    <>
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-4xl lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4">{h.headline}</h1>
            <p className="text-xl sm:text-2xl font-semibold text-text-dark leading-snug">{h.subheadline}</p>
            <p className="mt-5 text-lg text-text-light leading-relaxed">{h.supporting}</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">{warrantyOverview.title}</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10 lg:items-start">
              <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 to-transparent p-6 sm:p-8 lg:col-span-5">
                <p className="text-lg font-medium leading-relaxed text-text-dark">{warrantyOverview.paragraphs[0]}</p>
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-text-light lg:col-span-7">
                {warrantyOverview.paragraphs.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mx-auto max-w-5xl text-2xl font-bold text-primary sm:text-3xl lg:mx-0">
            {warrantyCovered.title}
          </h2>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {warrantyCovered.items.map((line) => (
              <li key={line}>
                <div className="group h-full rounded-xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md">
                  <CheckCircle2
                    className="mb-3 h-6 w-6 text-primary transition-transform duration-200 group-hover:scale-110"
                    aria-hidden
                  />
                  <p className="text-sm font-medium leading-snug text-text-dark sm:text-base">{line}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-3xl text-center text-base font-medium text-text-dark sm:text-lg lg:mx-0 lg:max-w-5xl lg:text-left">
            {warrantyCovered.closing}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">{warrantyConditions.title}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-text-light">{warrantyConditions.intro}</p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setExclusionsOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-primary/[0.04] sm:px-6 sm:py-5"
                aria-expanded={exclusionsOpen}
                id="warranty-exclusions-toggle"
                aria-controls="warranty-exclusions-panel"
              >
                <span className="text-base font-semibold text-text-dark sm:text-lg">
                  {warrantyConditions.notCoveredIntro}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${exclusionsOpen ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
              <div
                id="warranty-exclusions-panel"
                role="region"
                aria-labelledby="warranty-exclusions-toggle"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${exclusionsOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <ul className="space-y-3 border-t border-gray-100 px-5 py-5 sm:px-6">
                    {warrantyConditions.exclusions.map((line) => (
                      <li key={line} className="flex gap-3 text-text-light">
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" aria-hidden />
                        <span className="text-base leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">{warrantyCare.title}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-light">
                {warrantyCare.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-sm sm:p-8 lg:border-l-4 lg:border-l-secondary">
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">{warrantyTrust.title}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-light">
                {warrantyTrust.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setDisclaimerOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-primary/[0.04] sm:px-6 sm:py-5"
                aria-expanded={disclaimerOpen}
                id="warranty-disclaimer-toggle"
                aria-controls="warranty-disclaimer-panel"
              >
                <span className="text-base font-semibold text-primary sm:text-lg">{warrantyDisclaimer.title}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${disclaimerOpen ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
              <div
                id="warranty-disclaimer-panel"
                role="region"
                aria-labelledby="warranty-disclaimer-toggle"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${disclaimerOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="space-y-4 border-t border-gray-100 px-5 py-5 text-base leading-relaxed text-text-light sm:px-6 sm:text-lg">
                    {warrantyDisclaimer.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary to-primary-600 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-secondary sm:text-4xl">{warrantyFinalCta.headline}</h2>
          <p className="mb-8 text-xl text-white/90">{warrantyFinalCta.body}</p>
          <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <CTA
              href="/free-estimate"
              variant="secondary"
              className="px-8 py-4 text-lg font-semibold text-text-dark"
            >
              {warrantyFinalCta.primaryCta}
            </CTA>
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/90 bg-transparent px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/10"
            >
              {warrantyFinalCta.secondaryCta}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
