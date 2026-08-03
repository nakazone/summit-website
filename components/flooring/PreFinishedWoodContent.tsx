import Link from 'next/link'
import { BadgeCheck, Footprints, LayoutTemplate, Shield, Wind, Zap } from 'lucide-react'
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
  ImReveal,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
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

const benefitIcons = [Zap, Wind, Footprints, Shield, BadgeCheck]

export function PreFinishedWoodContent() {
  const h = preFinishedFlooringHero

  return (
    <>
      <InternalPageHero
        imageSrc="/assets/project1.jpg"
        imageAlt="Modern home with clean pre-finished hardwood floors"
        kicker="Pre-Finished Wood"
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
        <ImHeading label="Overview" title={preFinishedIntro.title} />
        <ImReveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light">
          {preFinishedIntro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ImReveal>
        <ImReveal className="mt-8">
          <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
            Request Free Estimate
          </CTA>
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Benefits" title={preFinishedWhyChoose.title} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {preFinishedWhyChoose.bullets.map((line, i) => {
            const Icon = benefitIcons[i] ?? BadgeCheck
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
            {preFinishedWhyChoose.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Durability" title={preFinishedDurability.title} />
        <ImReveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light">
          <p>{preFinishedDurability.body}</p>
          <p>{preFinishedDurability.body2}</p>
        </ImReveal>
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8">
          <ImCheckList items={preFinishedDurability.highlights} />
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={preFinishedSpeed.title}
        body={preFinishedSpeed.intro}
        items={preFinishedSpeed.noList}
        ctaLabel="Request Free Estimate"
        note={`${preFinishedSpeed.resultLabel} ${preFinishedSpeed.result}`}
      />

      <ImSection tone="warm">
        <ImHeading label="Design" title={preFinishedDesign.title} intro={preFinishedDesign.body} />
        <ImReveal className="mt-8 max-w-3xl">
          <p className="font-medium text-primary">{preFinishedDesign.customIntro}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {preFinishedDesign.customBullets.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 border border-primary/10 bg-white px-4 py-2 text-sm font-medium text-primary"
              >
                <LayoutTemplate className="h-4 w-4" aria-hidden />
                {b}
              </span>
            ))}
          </div>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Upkeep" title={preFinishedMaintenance.title} intro={preFinishedMaintenance.body} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={preFinishedMaintenance.bullets} />
        </ImReveal>
        <ImReveal className="mt-6 max-w-3xl border border-amber-200/80 bg-amber-50/80 p-5 text-sm leading-relaxed text-amber-950/95">
          <span className="font-semibold">Note: </span>
          {preFinishedMaintenance.note}
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="If damage occurs" title={preFinishedRepair.title} intro={preFinishedRepair.body} />
        <ImReveal className="mt-8 max-w-3xl">
          <ul className="space-y-2 text-lg text-gray-700">
            {preFinishedRepair.options.map((o) => (
              <li key={o} className="flex gap-2">
                <span className="text-secondary">▸</span>
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-medium text-primary">{preFinishedRepair.closing}</p>
          <div className="mt-6">
            <a href={SITE_PHONE_TEL} className="cta-button-secondary inline-flex px-8 py-3 text-base">
              Speak With a Specialist
            </a>
          </div>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading title={preFinishedComparison.title} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {preFinishedComparison.bullets.map((row, i) => (
            <ImAngularCard key={row.label} delayMs={50 + i * 40}>
              <h3 className="text-lg font-bold text-primary">{row.label}</h3>
              <p className="mt-3 text-text-light">
                <span className="font-semibold text-secondary">→ </span>
                {row.line}
              </p>
            </ImAngularCard>
          ))}
        </div>
        <ImReveal className="mx-auto mt-10 max-w-3xl">
          <p className="text-lg font-medium text-primary">{preFinishedComparison.closing}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/flooring/site-finished-wood" className="font-medium text-primary hover:underline">
              Explore site-finished hardwood →
            </Link>
            <CTA href="/free-estimate" variant="primary" className="px-6 py-3 text-base sm:ml-2">
              Get expert advice
            </CTA>
          </div>
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={preFinishedTrust.title} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={preFinishedTrust.checks} />
        </ImReveal>
      </ImSection>

      <ImFinalCtaBand
        headline={preFinishedFinalCta.headline}
        body={preFinishedFinalCta.body}
        primaryLabel={preFinishedFinalCta.primaryCta}
        secondaryLabel={preFinishedFinalCta.secondaryCta}
        secondaryHref={SITE_PHONE_TEL}
      />

      <ImSection tone="warm">
        <ImHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <ServiceFAQAccordion faqs={preFinishedFaqs} />
        </div>
      </ImSection>
    </>
  )
}
