/**
 * Full SEO landing template for /services/*-denver pages: hero, benefits, process,
 * before/after, FAQ accordion, service areas, JsonLd (Service + FAQPage).
 */
import {
  Droplets,
  Hammer,
  Home,
  Layers,
  Shield,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { JsonLd } from '@/components/JsonLd'
import { HeroLeadForm } from '@/components/HeroLeadForm'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'
import { ServiceAreasSection } from '@/components/ServiceAreasSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import {
  ImAngularCard,
  ImHeading,
  ImHeroActions,
  ImIconBadge,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
import { buildDenverServiceSchema } from '@/lib/schemas/serviceSchema'
import { buildFaqPageSchema } from '@/lib/schemas/faqSchema'
import { type DenverServicePageConfig, type BenefitIconKey } from '@/lib/denverServicePageConfig'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

const ICONS: Record<BenefitIconKey, LucideIcon> = {
  hammer: Hammer,
  shield: Shield,
  sparkles: Sparkles,
  home: Home,
  droplets: Droplets,
  stairs: Layers,
}

export function DenverSeoServicePage({ config }: { config: DenverServicePageConfig }) {
  const serviceLd = buildDenverServiceSchema({
    serviceName: config.h1.replace(' in Denver, CO', ''),
    description: config.metaDescription,
    serviceSlug: config.slug,
  })
  const faqLd = buildFaqPageSchema(config.faqs)

  return (
    <>
      <JsonLd schema={serviceLd} />
      <JsonLd schema={faqLd} />

      <InternalPageHero
        imageSrc={config.heroImage}
        imageAlt={`${config.h1} — Summit Flooring`}
        kicker="Summit Flooring · Denver, CO"
        headline={config.h1}
      >
        <p>{config.intro}</p>
        <ImHeroActions
          primaryLabel="Get Free Estimate"
          secondaryLabel="Speak With a Specialist"
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <div className="border-b border-primary/10 bg-[#f7f3ec] px-4 py-8 lg:hidden">
        <div className="mx-auto max-w-md">
          <HeroLeadForm
            defaultService={config.defaultLeadService}
            formId={`mobile-lead-${config.slug}`}
          />
        </div>
      </div>

      <ImSection>
        <ImHeading label="Why us" title="Why homeowners choose us" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {config.benefits.map((b, i) => {
            const Icon = ICONS[b.icon]
            return (
              <ImAngularCard key={b.title} delayMs={40 + i * 40}>
                <ImIconBadge>
                  <Icon className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <h3 className="text-lg font-bold text-primary">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-light">{b.body}</p>
              </ImAngularCard>
            )
          })}
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Process" title="Our process" />
        <ol className="mt-12 space-y-5">
          {config.process.map((step, i) => (
            <ImAngularCard key={step.title} delayMs={40 + i * 40}>
              <div className="flex gap-4">
                <ImIconBadge>
                  <span className="text-sm font-bold">{i + 1}</span>
                </ImIconBadge>
                <div>
                  <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-light">{step.body}</p>
                </div>
              </div>
            </ImAngularCard>
          ))}
        </ol>
      </ImSection>

      <ImSection>
        <ImHeading
          label="Results"
          title="See the transformation"
          intro="Drag the handle to compare before and after — representative of our craftsmanship."
        />
        <div className="mt-10">
          <BeforeAfterSlider
            presentation="fullscreen"
            beforeSrc={config.beforeAfter.beforeSrc}
            afterSrc={config.beforeAfter.afterSrc}
            beforeAlt={config.beforeAfter.beforeAlt}
            afterAlt={config.beforeAfter.afterAlt}
            projectLabel={config.beforeAfter.projectLabel}
          />
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title="Frequently asked questions" />
        <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <ServiceFAQAccordion faqs={config.faqs} />
        </div>
      </ImSection>

      <ServiceAreasSection />
    </>
  )
}
