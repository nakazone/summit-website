import { BadgeDollarSign, Droplets, Footprints, Layers, Shield, Sofa, Sparkles } from 'lucide-react'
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

const benefitIcons = [Droplets, Shield, Footprints, Sofa, BadgeDollarSign, Sparkles]

/**
 * Luxury Vinyl — prototype of the new internal marketing visual pattern.
 */
export function LuxuryVinylContent() {
  const h = luxuryVinylHero

  return (
    <>
      <InternalPageHero
        imageSrc="/assets/project3.jpg"
        imageAlt="Modern bright home with luxury vinyl plank flooring"
        kicker="Luxury Vinyl"
        headline={h.headline}
      >
        <p className="text-xl font-medium text-white/95">{h.subheadline}</p>
        <p>{h.supporting}</p>
        <ImHeroActions
          primaryLabel={h.primaryCta}
          secondaryLabel={h.secondaryCta}
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <ImSection>
        <ImHeading label="Overview" title={luxuryVinylIntro.title} />
        <ImReveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light">
          {luxuryVinylIntro.paragraphs.map((p) => (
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
        <ImHeading label="Benefits" title={luxuryVinylBenefits.title} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {luxuryVinylBenefits.bullets.map((line, i) => {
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
            {luxuryVinylBenefits.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={luxuryVinylMidCta.title}
        body={luxuryVinylMidCta.body}
        items={luxuryVinylMidCta.options}
        ctaLabel={luxuryVinylMidCta.cta}
        note={luxuryVinylMidCta.note}
      />

      <ImSection>
        <ImHeading label="Construction" title={luxuryVinylLayers.title} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {luxuryVinylLayers.layers.map((layer, i) => (
            <ImAngularCard key={layer.name} delayMs={40 + i * 35}>
              <ImIconBadge>
                <Layers className="h-5 w-5" aria-hidden />
              </ImIconBadge>
              <h3 className="text-lg font-bold text-primary">{layer.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-light">{layer.desc}</p>
            </ImAngularCard>
          ))}
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Compare cores" title={luxuryVinylSpcWpc.title} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImAngularCard delayMs={60}>
            <h3 className="text-xl font-bold text-primary">{luxuryVinylSpcWpc.spc.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {luxuryVinylSpcWpc.spc.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </ImAngularCard>
          <ImAngularCard delayMs={110}>
            <h3 className="text-xl font-bold text-primary">{luxuryVinylSpcWpc.wpc.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {luxuryVinylSpcWpc.wpc.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </ImAngularCard>
        </div>
        <ImReveal className="mx-auto mt-10 max-w-3xl">
          <p className="text-lg font-medium text-primary">{luxuryVinylSpcWpc.closing}</p>
          <div className="mt-6">
            <CTA href="/free-estimate" variant="primary" className="px-8 py-3 text-base">
              Request Free Consultation
            </CTA>
          </div>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading label="Design formats" title={luxuryVinylLvpLvt.title} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImAngularCard delayMs={50}>
            <h3 className="text-lg font-bold text-primary">{luxuryVinylLvpLvt.lvp.title}</h3>
            <p className="mt-3 text-text-light">
              <span className="font-semibold text-secondary">→ </span>
              {luxuryVinylLvpLvt.lvp.line}
            </p>
          </ImAngularCard>
          <ImAngularCard delayMs={90}>
            <h3 className="text-lg font-bold text-primary">{luxuryVinylLvpLvt.lvt.title}</h3>
            <p className="mt-3 text-text-light">
              <span className="font-semibold text-secondary">→ </span>
              {luxuryVinylLvpLvt.lvt.line}
            </p>
          </ImAngularCard>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-lg text-text-light sm:mx-0 sm:text-left">
          {luxuryVinylLvpLvt.useCase}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={luxuryVinylLove.title} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={luxuryVinylLove.checks} />
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading title={luxuryVinylTrust.title} />
        <ImReveal className="mt-8 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8">
          <ImCheckList items={luxuryVinylTrust.checks} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-2xl text-base font-medium leading-relaxed text-primary sm:mx-0 sm:text-lg">
          {luxuryVinylTrust.closing}
        </p>
      </ImSection>

      <ImFinalCtaBand
        headline={luxuryVinylFinalCta.headline}
        body={luxuryVinylFinalCta.body}
        primaryLabel={luxuryVinylFinalCta.primaryCta}
        secondaryLabel={luxuryVinylFinalCta.secondaryCta}
        secondaryHref={SITE_PHONE_TEL}
        footnote={luxuryVinylFinalCta.location}
      />

      <ImSection tone="warm">
        <ImHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <ServiceFAQAccordion faqs={luxuryVinylFaqs} />
        </div>
      </ImSection>
    </>
  )
}
