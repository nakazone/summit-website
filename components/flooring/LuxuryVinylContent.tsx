import type { ReactNode } from 'react'
import {
  BadgeDollarSign,
  CheckCircle2,
  Droplets,
  Footprints,
  Layers,
  Shield,
  Sofa,
  Sparkles,
} from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  luxuryVinylBenefits,
  luxuryVinylFaqs,
  luxuryVinylFinalCta,
  luxuryVinylHero,
  luxuryVinylIntro,
  luxuryVinylLayers,
  luxuryVinylLove,
  luxuryVinylLvpLvt,
  luxuryVinylMidCta,
  luxuryVinylSpcWpc,
  luxuryVinylTrust,
} from '@/data/luxuryVinylFlooringPage'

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

const benefitIcons = [Droplets, Shield, Footprints, Sofa, BadgeDollarSign, Sparkles]

export function LuxuryVinylContent() {
  const h = luxuryVinylHero

  return (
    <>
      <PremiumHeroSection
        imageSrc="/assets/project3.jpg"
        imageAlt="Modern bright home with luxury vinyl plank flooring"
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
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{luxuryVinylIntro.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              {luxuryVinylIntro.paragraphs.map((p) => (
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
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{luxuryVinylBenefits.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {luxuryVinylBenefits.bullets.map((line, i) => {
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
            <p className="text-lg font-medium text-gray-800">{luxuryVinylBenefits.closing}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold sm:text-4xl">{luxuryVinylMidCta.title}</h2>
            <p className="mt-4 text-lg text-primary-100">{luxuryVinylMidCta.body}</p>
            <ul className="mx-auto mt-6 max-w-lg space-y-3 text-left text-base text-primary-100">
              {luxuryVinylMidCta.options.map((opt) => (
                <li key={opt} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CTA
                href="/free-estimate"
                variant="primary"
                className="px-10 py-4 text-lg font-semibold shadow-lg"
              >
                {luxuryVinylMidCta.cta}
              </CTA>
            </div>
            <p className="mt-4 text-sm text-primary-200/95">{luxuryVinylMidCta.note}</p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{luxuryVinylLayers.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {luxuryVinylLayers.layers.map((layer, i) => (
              <SectionShell
                key={layer.name}
                delayMs={40 + i * 35}
                className="rounded-2xl border border-gray-200 bg-gray-50/50 p-6 shadow-sm"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                  <Layers className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-primary">{layer.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{layer.desc}</p>
              </SectionShell>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{luxuryVinylSpcWpc.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <SectionShell
              delayMs={60}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-primary">{luxuryVinylSpcWpc.spc.title}</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                {luxuryVinylSpcWpc.spc.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary-600">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </SectionShell>
            <SectionShell
              delayMs={100}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-primary">{luxuryVinylSpcWpc.wpc.title}</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                {luxuryVinylSpcWpc.wpc.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary-600">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </SectionShell>
          </div>
          <SectionShell className="mx-auto mt-10 max-w-3xl text-center sm:text-left">
            <p className="text-lg font-medium text-gray-800">{luxuryVinylSpcWpc.closing}</p>
            <div className="mt-6">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
                Request Free Consultation
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{luxuryVinylLvpLvt.title}</h2>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SectionShell
              delayMs={50}
              className="rounded-2xl border border-primary-100 bg-primary-50/40 p-8"
            >
              <h3 className="text-lg font-bold text-primary">{luxuryVinylLvpLvt.lvp.title}</h3>
              <p className="mt-3 text-gray-700">
                <span className="font-semibold text-primary-600">→ </span>
                {luxuryVinylLvpLvt.lvp.line}
              </p>
            </SectionShell>
            <SectionShell
              delayMs={90}
              className="rounded-2xl border border-primary-100 bg-primary-50/40 p-8"
            >
              <h3 className="text-lg font-bold text-primary">{luxuryVinylLvpLvt.lvt.title}</h3>
              <p className="mt-3 text-gray-700">
                <span className="font-semibold text-primary-600">→ </span>
                {luxuryVinylLvpLvt.lvt.line}
              </p>
            </SectionShell>
          </div>
          <SectionShell className="mx-auto mt-8 max-w-3xl">
            <p className="text-center text-lg text-gray-600 sm:text-left">{luxuryVinylLvpLvt.useCase}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-left sm:text-4xl">
              {luxuryVinylLove.title}
            </h2>
            <ul className="mt-8 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {luxuryVinylLove.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </SectionShell>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-left sm:text-4xl">
              {luxuryVinylTrust.title}
            </h2>
            <ul className="mt-8 space-y-4 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 shadow-sm">
              {luxuryVinylTrust.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg font-medium text-gray-800 sm:text-left">
              {luxuryVinylTrust.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-secondary sm:text-4xl">{luxuryVinylFinalCta.headline}</h2>
            <p className="mt-4 text-lg text-primary-100">{luxuryVinylFinalCta.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg font-semibold">
                {luxuryVinylFinalCta.primaryCta}
              </CTA>
              <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-lg font-semibold">
                {luxuryVinylFinalCta.secondaryCta}
              </a>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-primary-200/95">{luxuryVinylFinalCta.location}</p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Frequently Asked Questions</h2>
          <ServiceFAQAccordion faqs={luxuryVinylFaqs} />
        </div>
      </section>
    </>
  )
}
