import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  BadgeCheck,
  CheckCircle2,
  Footprints,
  LayoutTemplate,
  Shield,
  Wind,
  Zap,
} from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  preFinishedComparison,
  preFinishedDesign,
  preFinishedDurability,
  preFinishedFaqs,
  preFinishedFinalCta,
  preFinishedFlooringHero,
  preFinishedIntro,
  preFinishedMaintenance,
  preFinishedRepair,
  preFinishedSpeed,
  preFinishedTrust,
  preFinishedWhyChoose,
} from '@/data/preFinishedWoodFlooringPage'

import { SITE_PHONE_TEL } from '@/lib/siteConfig'

const TEL_HREF = SITE_PHONE_TEL

function SectionShell({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  return (
    <div
      className={['sf-reveal', className].filter(Boolean).join(' ')}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  )
}

const benefitIcons = [Zap, Wind, Footprints, Shield, BadgeCheck]

export function PreFinishedWoodContent() {
  const h = preFinishedFlooringHero

  return (
    <>
      <PremiumHeroSection
        imageSrc="/assets/project1.jpg"
        imageAlt="Modern home with clean pre-finished hardwood floors"
      >
        <PremiumHeroGlassPanel className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
            Summit Flooring
          </p>
          <h1 className="text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">{h.headline}</h1>
          <p className="mt-4 text-xl font-semibold leading-snug text-primary sm:text-2xl">{h.subheadline}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg">{h.supporting}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg shadow-lg">
              {h.primaryCta}
            </CTA>
            <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-center text-lg shadow-lg">
              {h.secondaryCta}
            </a>
          </div>
        </PremiumHeroGlassPanel>
      </PremiumHeroSection>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedIntro.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              {preFinishedIntro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
                Request Free Estimate
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedWhyChoose.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {preFinishedWhyChoose.bullets.map((line, i) => {
              const Icon = benefitIcons[i] ?? CheckCircle2
              return (
                <SectionShell
                  key={line}
                  delayMs={60 + i * 45}
                  className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-sm ring-1 ring-black/[0.03]"
                >
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <p className="font-medium leading-snug text-gray-800">{line}</p>
                </SectionShell>
              )
            })}
          </div>
          <SectionShell className="mx-auto mt-10 max-w-3xl text-center sm:text-left">
            <p className="text-lg font-medium text-gray-800">{preFinishedWhyChoose.closing}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedDurability.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">{preFinishedDurability.body}</p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{preFinishedDurability.body2}</p>
            <ul className="mt-8 space-y-3">
              {preFinishedDurability.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold sm:text-4xl">{preFinishedSpeed.title}</h2>
            <p className="mt-4 text-lg text-primary-100">{preFinishedSpeed.intro}</p>
            <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-primary-100">
              {preFinishedSpeed.noList.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-secondary">{preFinishedSpeed.resultLabel}</p>
            <p className="mt-2 text-lg text-white">{preFinishedSpeed.result}</p>
            <div className="mt-8">
              <CTA
                href="/free-estimate"
                variant="primary"
                className="px-10 py-4 text-lg font-semibold shadow-lg"
              >
                Request Free Estimate
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedDesign.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">{preFinishedDesign.body}</p>
            <p className="mt-6 font-medium text-gray-800">{preFinishedDesign.customIntro}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {preFinishedDesign.customBullets.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/50 px-4 py-2 text-sm font-medium text-primary"
                >
                  <LayoutTemplate className="h-4 w-4" aria-hidden />
                  {b}
                </span>
              ))}
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedMaintenance.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{preFinishedMaintenance.body}</p>
            <ul className="mt-6 space-y-3">
              {preFinishedMaintenance.bullets.map((b) => (
                <li key={b} className="flex gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="text-gray-800">{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-950/95">
              <span className="font-semibold">Note: </span>
              {preFinishedMaintenance.note}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedRepair.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{preFinishedRepair.body}</p>
            <ul className="mt-6 space-y-3">
              {preFinishedRepair.options.map((o) => (
                <li key={o} className="flex gap-2 text-gray-800">
                  <span className="text-primary-600">•</span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-medium text-gray-800">{preFinishedRepair.closing}</p>
            <div className="mt-8">
              <a href={TEL_HREF} className="cta-button-secondary inline-flex px-8 py-3 text-base">
                Speak With a Specialist
              </a>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{preFinishedComparison.title}</h2>
            <ul className="mt-8 space-y-4">
              {preFinishedComparison.bullets.map((row) => (
                <li
                  key={row.label}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <span className="font-bold text-primary">{row.label}</span>
                  <span className="text-gray-600"> → </span>
                  <span className="text-gray-800">{row.line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg font-medium text-gray-800">{preFinishedComparison.closing}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/flooring/site-finished-wood" className="font-medium text-primary hover:underline">
                Explore site-finished hardwood →
              </Link>
              <CTA href="/free-estimate" variant="primary" className="px-6 py-3 text-base sm:ml-2">
                Get expert advice
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-left sm:text-4xl">
              {preFinishedTrust.title}
            </h2>
            <ul className="mt-8 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {preFinishedTrust.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-secondary sm:text-4xl">{preFinishedFinalCta.headline}</h2>
            <p className="mt-4 text-lg text-primary-100">{preFinishedFinalCta.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg font-semibold">
                {preFinishedFinalCta.primaryCta}
              </CTA>
              <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-lg font-semibold">
                {preFinishedFinalCta.secondaryCta}
              </a>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Frequently Asked Questions</h2>
          <ServiceFAQAccordion faqs={preFinishedFaqs} />
        </div>
      </section>
    </>
  )
}
