import { BadgeDollarSign, Droplets, Home, Palette, Shield, Sparkles, Zap } from 'lucide-react'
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

const benefitIcons = [Droplets, BadgeDollarSign, Shield, Sparkles, Palette, Zap]

export function LaminateContent() {
  const h = laminateHero

  return (
    <>
      <InternalPageHero
        imageSrc="/assets/project4.jpg"
        imageAlt="Modern home interior with clean laminate flooring"
        kicker="Laminate"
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
        <ImHeading label="Overview" title={laminateIntro.title} />
        <ImReveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light">
          {laminateIntro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ImReveal>
        <ImReveal className="mt-8">
          <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
            Request Free Consultation
          </CTA>
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Benefits" title={laminateBenefits.title} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {laminateBenefits.bullets.map((line, i) => {
            const Icon = benefitIcons[i] ?? Sparkles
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
            {laminateBenefits.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Performance" title={laminateWaterproof.title} intro={laminateWaterproof.body} />
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {laminateWaterproof.rooms.map((room, i) => (
            <ImAngularCard key={room} delayMs={40 + i * 35}>
              <ImIconBadge>
                <Droplets className="h-5 w-5" aria-hidden />
              </ImIconBadge>
              <p className="font-semibold leading-snug text-primary">{room}</p>
            </ImAngularCard>
          ))}
        </div>
        <ImReveal className="mx-auto mt-12 max-w-3xl border-l-2 border-secondary pl-5">
          <p className="text-base font-medium leading-relaxed text-primary sm:text-lg">
            {laminateWaterproof.result}
          </p>
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={laminateMidCta.title}
        body={laminateMidCta.body}
        ctaLabel={laminateMidCta.cta}
        note={laminateMidCta.note}
      />

      <ImSection tone="warm">
        <ImHeading label="Design" title={laminateDesign.title} intro={laminateDesign.intro} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={laminateDesign.styles} />
        </ImReveal>
        <ImReveal className="mt-8 max-w-3xl">
          <p className="text-lg font-medium text-primary">{laminateDesign.closing}</p>
          <div className="mt-6">
            <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
              Request Free Consultation
            </CTA>
          </div>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Durability" title={laminatePerformance.title} intro={laminatePerformance.intro} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8">
          <ImCheckList items={laminatePerformance.resists} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-text-light sm:mx-0">
          {laminatePerformance.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Upkeep" title={laminateMaintenance.title} intro={laminateMaintenance.intro} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={laminateMaintenance.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-2xl text-lg font-medium leading-relaxed text-primary sm:mx-0">
          {laminateMaintenance.closing}
        </p>
      </ImSection>

      <ImSection>
        <ImHeading label="Where it fits" title={laminateRooms.title} intro={laminateRooms.intro} />
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {laminateRooms.rooms.map((room, i) => (
            <ImAngularCard key={room} delayMs={40 + i * 30} className="text-center">
              <div className="flex flex-col items-center">
                <ImIconBadge>
                  <Home className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <p className="text-sm font-semibold text-primary">{room}</p>
              </div>
            </ImAngularCard>
          ))}
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={laminateTrust.title} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={laminateTrust.checks} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-2xl text-base font-medium leading-relaxed text-primary sm:mx-0 sm:text-lg">
          {laminateTrust.closing}
        </p>
      </ImSection>

      <ImFinalCtaBand
        headline={laminateFinalCta.headline}
        body={laminateFinalCta.body}
        primaryLabel={laminateFinalCta.primaryCta}
        secondaryLabel={laminateFinalCta.secondaryCta}
        secondaryHref={SITE_PHONE_TEL}
        footnote={laminateFinalCta.location}
      />

      <ImSection tone="warm">
        <ImHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <ServiceFAQAccordion faqs={laminateFaqs} />
        </div>
      </ImSection>
    </>
  )
}
