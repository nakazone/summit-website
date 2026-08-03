import type { ReactNode } from 'react'
import {
  BadgeDollarSign,
  CheckCircle2,
  Droplets,
  Home,
  Palette,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  laminateBenefits,
  laminateDesign,
  laminateFaqs,
  laminateFinalCta,
  laminateHero,
  laminateIntro,
  laminateMaintenance,
  laminateMidCta,
  laminatePerformance,
  laminateRooms,
  laminateTrust,
  laminateWaterproof,
} from '@/data/laminateFlooringPage'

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

const benefitIcons = [Droplets, BadgeDollarSign, Shield, Sparkles, Palette, Zap]

export function LaminateContent() {
  const h = laminateHero

  return (
    <>
      <PremiumHeroSection
        imageSrc="/assets/project4.jpg"
        imageAlt="Modern home interior with clean laminate flooring"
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
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateIntro.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              {laminateIntro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
                Request Free Consultation
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateBenefits.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {laminateBenefits.bullets.map((line, i) => {
              const Icon = benefitIcons[i] ?? CheckCircle2
              return (
                <SectionShell
                  key={line}
                  delayMs={50 + i * 40}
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
            <p className="text-lg font-medium text-gray-800">{laminateBenefits.closing}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateWaterproof.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">{laminateWaterproof.body}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {laminateWaterproof.rooms.map((room) => (
                <div
                  key={room}
                  className="rounded-xl border border-primary-100 bg-primary-50/50 px-4 py-3 text-center text-sm font-medium text-primary"
                >
                  {room}
                </div>
              ))}
            </div>
            <p className="mt-8 text-lg font-semibold text-gray-800">{laminateWaterproof.result}</p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold sm:text-4xl">{laminateMidCta.title}</h2>
            <p className="mt-4 text-lg text-primary-100">{laminateMidCta.body}</p>
            <div className="mt-8">
              <CTA
                href="/free-estimate"
                variant="primary"
                className="px-10 py-4 text-lg font-semibold shadow-lg"
              >
                {laminateMidCta.cta}
              </CTA>
            </div>
            <p className="mt-4 text-sm text-primary-200/95">{laminateMidCta.note}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateDesign.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{laminateDesign.intro}</p>
            <ul className="mt-6 space-y-3">
              {laminateDesign.styles.map((s) => (
                <li
                  key={s}
                  className="flex gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="text-gray-800">{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg font-medium text-gray-800">{laminateDesign.closing}</p>
            <div className="mt-6">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
                Request Free Consultation
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminatePerformance.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{laminatePerformance.intro}</p>
            <ul className="mt-6 space-y-3">
              {laminatePerformance.resists.map((r) => (
                <li key={r} className="flex gap-2 text-lg text-gray-800">
                  <span className="text-primary-600">•</span>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg text-gray-700">{laminatePerformance.closing}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateMaintenance.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{laminateMaintenance.intro}</p>
            <ul className="mt-6 space-y-3">
              {laminateMaintenance.bullets.map((b) => (
                <li key={b} className="flex gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="text-gray-800">{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg font-medium text-gray-800">{laminateMaintenance.closing}</p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{laminateRooms.title}</h2>
            <p className="mt-4 text-lg text-gray-600">{laminateRooms.intro}</p>
          </SectionShell>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {laminateRooms.rooms.map((room, i) => (
              <SectionShell
                key={room}
                delayMs={40 + i * 30}
                className="flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50/50 p-6 text-center shadow-sm"
              >
                <Home className="mb-2 h-6 w-6 text-primary-600" aria-hidden />
                <span className="text-sm font-semibold text-gray-800">{room}</span>
              </SectionShell>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-left sm:text-4xl">
              {laminateTrust.title}
            </h2>
            <ul className="mt-8 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {laminateTrust.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg font-medium text-gray-800 sm:text-left">
              {laminateTrust.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-secondary sm:text-4xl">{laminateFinalCta.headline}</h2>
            <p className="mt-4 text-lg text-primary-100">{laminateFinalCta.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg font-semibold">
                {laminateFinalCta.primaryCta}
              </CTA>
              <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-lg font-semibold">
                {laminateFinalCta.secondaryCta}
              </a>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-primary-200/95">{laminateFinalCta.location}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Frequently Asked Questions</h2>
          <ServiceFAQAccordion faqs={laminateFaqs} />
        </div>
      </section>
    </>
  )
}
