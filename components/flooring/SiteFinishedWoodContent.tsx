import Link from 'next/link'
import { Gem, Layers, Link2, Palette, Sparkles } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  ImAngularCard,
  ImCheckList,
  ImFinalCtaBand,
  ImHeading,
  ImHeroActions,
  ImIconBadge,
  ImMidCtaBand,
  ImProcessSteps,
  ImReveal,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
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

import { SITE_PHONE_TEL } from '@/lib/siteConfig'

const whyIcons = [Palette, Layers, Sparkles, Link2, Gem]

export function SiteFinishedWoodContent() {
  const h = siteFinishedFlooringHero

  return (
    <>
      <InternalPageHero
        imageSrc="/assets/project2.jpg"
        imageAlt="Continuous hardwood flooring in a modern home"
        kicker="Site-Finished Wood"
        headline={h.headline}
      >
        <p className="text-xl font-medium text-primary">{h.subheadline}</p>
        <p>{h.supporting}</p>
        <ImHeroActions
          primaryLabel={h.primaryCta}
          secondaryLabel={h.secondaryCta}
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <ImSection>
        <ImHeading label="Overview" title={siteFinishedIntro.title} />
        <ImReveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light">
          {siteFinishedIntro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Benefits" title={siteFinishedWhyChoose.title} intro={siteFinishedWhyChoose.hook} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteFinishedWhyChoose.bullets.map((line, i) => {
            const Icon = whyIcons[i] ?? Sparkles
            return (
              <ImAngularCard key={line} delayMs={50 + i * 40}>
                <ImIconBadge>
                  <Icon className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <p className="font-semibold leading-snug text-primary">{line}</p>
              </ImAngularCard>
            )
          })}
        </div>
        <ImReveal className="mx-auto mt-12 max-w-3xl border-l-2 border-secondary pl-5">
          <p className="text-base font-medium leading-relaxed text-primary sm:text-lg">
            {siteFinishedWhyChoose.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Custom-built" title={siteFinishedTransformation.title} />
        <ImReveal className="mt-8 max-w-3xl text-lg leading-relaxed text-text-light">
          <p>{siteFinishedTransformation.body}</p>
        </ImReveal>
        <ImReveal className="mt-8">
          <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
            Request Free Consultation
          </CTA>
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={siteFinishedMidCta.title}
        body={siteFinishedMidCta.body}
        items={siteFinishedMidCta.options}
        ctaLabel={siteFinishedMidCta.cta}
        note={siteFinishedMidCta.note}
      />

      <ImSection tone="warm">
        <ImHeading label="Process" title={siteFinishedProcess.title} />
        <ImProcessSteps steps={siteFinishedProcess.steps} />
        <ImReveal className="mx-auto mt-10 max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-text-light">{siteFinishedProcess.support}</p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImAngularCard className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="summit-section-label mb-2 text-secondary-800">Next step</p>
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">Get a free estimate</h2>
              <p className="mt-3 text-base leading-relaxed text-text-light">
                Tell us about your site-finished wood project — we&apos;ll review species, stain, and finish
                options with you in person.
              </p>
            </div>
            <Link href="/free-estimate" className="cta-button cta-button-sm shrink-0 text-center">
              Get Free Estimate →
            </Link>
          </div>
        </ImAngularCard>
      </ImSection>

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

      <ImSection>
        <ImHeading label="Protection" title={siteFinishedProtective.title} intro={siteFinishedProtective.intro} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImAngularCard delayMs={60}>
            <h3 className="text-xl font-bold text-primary">{siteFinishedProtective.waterBased.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {siteFinishedProtective.waterBased.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </ImAngularCard>
          <ImAngularCard delayMs={110}>
            <h3 className="text-xl font-bold text-primary">{siteFinishedProtective.oilBased.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {siteFinishedProtective.oilBased.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </ImAngularCard>
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={siteFinishedTrust.title} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={siteFinishedTrust.checks} />
        </ImReveal>
      </ImSection>

      <ImFinalCtaBand
        headline={siteFinishedFinalCta.headline}
        body={siteFinishedFinalCta.body}
        primaryLabel={siteFinishedFinalCta.primaryCta}
        secondaryLabel={siteFinishedFinalCta.secondaryCta}
        secondaryHref={SITE_PHONE_TEL}
        footnote={siteFinishedFinalCta.location}
      />

      <ImSection tone="warm">
        <ImHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <ServiceFAQAccordion faqs={siteFinishedFaqs} />
        </div>
      </ImSection>
    </>
  )
}
