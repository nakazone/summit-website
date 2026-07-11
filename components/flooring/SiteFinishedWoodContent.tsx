import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  CheckCircle2,
  Gem,
  Layers,
  Link2,
  Palette,
  Sparkles,
} from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  siteFinishedFaqs,
  siteFinishedFinalCta,
  siteFinishedFlooringHero,
  siteFinishedIntro,
  siteFinishedMidCta,
  siteFinishedProcess,
  siteFinishedProtective,
  siteFinishedTransformation,
  siteFinishedTrust,
  siteFinishedWhyChoose,
} from '@/data/siteFinishedWoodFlooringPage'
import { SiteFinishedStepProgress } from '@/components/site-finished/SiteFinishedStepProgress'
import { StainColorsGallery } from '@/components/site-finished/StainColorsGallery'
import { WoodGradesSection } from '@/components/site-finished/WoodGradesSection'
import { WoodSpeciesSelector } from '@/components/site-finished/WoodSpeciesSelector'

const TEL_HREF = 'tel:+17207519813'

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

const whyIcons = [Palette, Layers, Sparkles, Link2, Gem]

export function SiteFinishedWoodContent() {
  const h = siteFinishedFlooringHero

  return (
    <>
      {/* Hero — layout shared via PremiumHeroSection across flooring + services */}
      <PremiumHeroSection
        imageSrc="/assets/project2.jpg"
        imageAlt="Continuous hardwood flooring in a modern home"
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
            <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-lg shadow-lg text-center">
              {h.secondaryCta}
            </a>
          </div>
        </PremiumHeroGlassPanel>
      </PremiumHeroSection>

      {/* Intro */}
      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{siteFinishedIntro.title}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              {siteFinishedIntro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </SectionShell>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{siteFinishedWhyChoose.title}</h2>
            <p className="mt-4 text-lg font-medium text-primary-800/90">{siteFinishedWhyChoose.hook}</p>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteFinishedWhyChoose.bullets.map((line, i) => {
              const Icon = whyIcons[i] ?? CheckCircle2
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
            <p className="text-lg font-medium text-gray-800">{siteFinishedWhyChoose.closing}</p>
          </SectionShell>
        </div>
      </section>

      {/* Transformation */}
      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{siteFinishedTransformation.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">{siteFinishedTransformation.body}</p>
            <div className="mt-8">
              <CTA href="/free-estimate" variant="secondary" className="px-8 py-3 text-base">
                Request Free Consultation
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionShell>
            <h2 className="text-3xl font-bold sm:text-4xl">{siteFinishedMidCta.title}</h2>
            <p className="mt-4 text-lg text-primary-100">{siteFinishedMidCta.body}</p>
            <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-left text-base text-primary-100 sm:mx-auto">
              {siteFinishedMidCta.options.map((opt) => (
                <li key={opt} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  {opt}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="px-10 py-4 text-lg font-semibold shadow-lg"
              >
                {siteFinishedMidCta.cta}
              </CTA>
            </div>
            <p className="mt-4 text-sm text-primary-200/95">{siteFinishedMidCta.note}</p>
          </SectionShell>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{siteFinishedProcess.title}</h2>
          </SectionShell>
          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            {siteFinishedProcess.steps.map((label, i) => (
              <SectionShell
                key={label}
                delayMs={50 + i * 40}
                className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50/50 p-5 sm:gap-5 sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow">
                  {i + 1}
                </div>
                <p className="pt-2 text-base font-medium leading-snug text-gray-800 sm:text-lg">{label}</p>
              </SectionShell>
            ))}
          </div>
          <SectionShell className="mx-auto mt-10 max-w-3xl text-center sm:text-left">
            <p className="text-lg leading-relaxed text-gray-600">{siteFinishedProcess.support}</p>
          </SectionShell>
        </div>
      </section>

      <div className="border-t border-primary-100 bg-gradient-to-r from-primary-50/60 via-white to-secondary/10">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-primary-100 bg-white p-6 shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Interactive tool</p>
              <h2 className="mt-1 font-sans text-2xl font-bold text-primary sm:text-3xl">Try the Floor Customizer</h2>
              <p className="mt-2 text-base text-gray-600">
                Choose wood species, grade, DuraSeal stain, and finish in one guided flow—then open a free estimate with
                your selections already filled in.
              </p>
            </div>
            <Link
              href="/floor-customizer"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-center text-sm font-bold text-white shadow-md transition hover:bg-primary-700"
            >
              Try the Floor Customizer →
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive species / grades / stain configurator */}
      <div className="border-t border-primary-100">
        <SiteFinishedStepProgress />
        <section
          id="site-finished-step-1"
          className="scroll-mt-28 bg-gradient-to-b from-white to-bg-light/90 md:scroll-mt-44"
        >
          <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 text-center font-sans sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Step 1: Choose Your Wood Species</h2>
          </div>
          <WoodSpeciesSelector />
        </section>
        <section
          id="site-finished-step-2"
          className="scroll-mt-28 border-t border-primary-100 bg-white md:scroll-mt-44"
        >
          <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 text-center font-sans sm:px-6 sm:pt-12 lg:px-8 lg:pt-12">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Step 2: Select Your Grade</h2>
          </div>
          <WoodGradesSection />
        </section>
        <section
          id="site-finished-step-3"
          className="scroll-mt-28 border-t border-primary-100 bg-bg-light/40 md:scroll-mt-44"
        >
          <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 text-center font-sans sm:px-6 sm:pt-12 lg:px-8 lg:pt-12">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Step 3: Pick Your Stain Color</h2>
          </div>
          <StainColorsGallery />
        </section>
      </div>

      {/* Protective finishes */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{siteFinishedProtective.title}</h2>
            <p className="mt-4 text-lg text-gray-600">{siteFinishedProtective.intro}</p>
          </SectionShell>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <SectionShell
              delayMs={60}
              className="rounded-2xl border border-gray-200 bg-gray-50/50 p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-primary">{siteFinishedProtective.waterBased.title}</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                {siteFinishedProtective.waterBased.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary-600">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </SectionShell>
            <SectionShell
              delayMs={120}
              className="rounded-2xl border border-gray-200 bg-gray-50/50 p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-primary">{siteFinishedProtective.oilBased.title}</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                {siteFinishedProtective.oilBased.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary-600">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </SectionShell>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {siteFinishedTrust.title}
            </h2>
            <ul className="mt-8 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {siteFinishedTrust.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </SectionShell>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-14 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionShell>
            <h2 className="text-3xl font-bold text-secondary sm:text-4xl">{siteFinishedFinalCta.headline}</h2>
            <p className="mt-4 text-lg text-primary-100">{siteFinishedFinalCta.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTA href="/free-estimate" variant="secondary" className="px-8 py-4 text-lg font-semibold">
                {siteFinishedFinalCta.primaryCta}
              </CTA>
              <a href={TEL_HREF} className="cta-button-secondary px-8 py-4 text-lg font-semibold">
                {siteFinishedFinalCta.secondaryCta}
              </a>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-primary-200/95">{siteFinishedFinalCta.location}</p>
          </SectionShell>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Frequently Asked Questions</h2>
          <ServiceFAQAccordion faqs={siteFinishedFaqs} />
        </div>
      </section>
    </>
  )
}
