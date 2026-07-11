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
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import { buildDenverServiceSchema } from '@/lib/schemas/serviceSchema'
import { buildFaqPageSchema } from '@/lib/schemas/faqSchema'
import { type DenverServicePageConfig, type BenefitIconKey } from '@/lib/denverServicePageConfig'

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

      <PremiumHeroSection imageSrc={config.heroImage} imageAlt={`${config.h1} — Summit Flooring`}>
        <div className="max-w-2xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
            Summit Flooring · Denver, CO
          </p>
          <h1 className="text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">{config.h1}</h1>
          <p className="text-base leading-relaxed text-gray-800 sm:text-lg">{config.intro}</p>
          <div className="lg:hidden">
            <PremiumHeroGlassPanel className="mt-2">
              <HeroLeadForm
                defaultService={config.defaultLeadService}
                formId={`mobile-lead-${config.slug}`}
              />
            </PremiumHeroGlassPanel>
          </div>
        </div>
      </PremiumHeroSection>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl">Why homeowners choose us</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {config.benefits.map((b) => {
              const Icon = ICONS[b.icon]
              return (
                <div key={b.title} className="rounded-xl border border-gray-100 bg-bg-light p-6 shadow-sm">
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">{b.title}</h3>
                  <p className="mt-2 text-gray-600">{b.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl">Our process</h2>
          <ol className="mt-10 space-y-8">
            {config.process.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-primary">{step.title}</h3>
                  <p className="mt-1 text-gray-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">See the transformation</h2>
            <p className="mt-2 text-gray-600">
              Drag the handle to compare before and after — representative of our craftsmanship.
            </p>
          </div>
          <div className="mt-8">
            <BeforeAfterSlider
              presentation="fullscreen"
              beforeSrc={config.beforeAfter.beforeSrc}
              afterSrc={config.beforeAfter.afterSrc}
              beforeAlt={config.beforeAfter.beforeAlt}
              afterAlt={config.beforeAfter.afterAlt}
              projectLabel={config.beforeAfter.projectLabel}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Frequently asked questions</h2>
          <ServiceFAQAccordion faqs={config.faqs} />
        </div>
      </section>

      <ServiceAreasSection />
    </>
  )
}
