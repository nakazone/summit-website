import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import { buildFaqPageSchema } from '@/lib/schemas/faqSchema'
import { getDefaultServicePageFaqs } from '@/lib/schemas/defaultServiceFaqs'
import { buildDenverServiceSchema } from '@/lib/schemas/serviceSchema'
import { portfolioCoverImage, portfolioProjects } from '@/data/portfolioProjects'
import { getServiceBySlug, getAllServiceSlugs } from '@/data/services'
import { menuServices } from '@/data/menuServices'
import { ServiceAreasSection } from '@/components/ServiceAreasSection'
import { CTA } from '@/components/ui/CTA'
import { HeroLeadForm } from '@/components/HeroLeadForm'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import { ServiceExtendedContent } from '@/components/marketing/ServiceExtendedContent'
import { HardwoodInstallationMarketingSections } from '@/components/marketing/HardwoodInstallationMarketingSections'
import { ImFinalCtaBand } from '@/components/marketing/InternalMarketingUI'
import { WaterDamageMarketingSections } from '@/components/marketing/WaterDamageMarketingSections'
import { ExtendExistingHardwoodMarketingSections } from '@/components/marketing/ExtendExistingHardwoodMarketingSections'
import { ScreenAndCoatMarketingSections } from '@/components/marketing/ScreenAndCoatMarketingSections'
import { SelfLevelingMarketingSections } from '@/components/marketing/SelfLevelingMarketingSections'
import { CustomStairsMarketingSections } from '@/components/marketing/CustomStairsMarketingSections'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'
import { hardwoodFinalCta } from '@/data/hardwoodInstallationMarketing'
import {
  extendExistingHardwoodFaqs,
  extendExistingHardwoodFaqSectionTitle,
  extendExistingHardwoodFinalCta,
  extendExistingHardwoodHero,
} from '@/data/extendExistingHardwoodMarketing'
import {
  screenAndCoatFaqs,
  screenAndCoatFaqSectionTitle,
  screenAndCoatFinalCta,
  screenAndCoatHero,
} from '@/data/screenAndCoatMarketing'
import {
  selfLevelingFaqs,
  selfLevelingFaqSectionTitle,
  selfLevelingFinalCta,
  selfLevelingHero,
} from '@/data/selfLevelingMarketing'
import {
  customStairsFaqs,
  customStairsFinalCta,
  customStairsHero,
} from '@/data/customStairsMarketing'
import {
  waterDamageFaqs,
  waterDamageFaqSectionTitle,
  waterDamageFinalCta,
  waterDamageHero,
} from '@/data/waterDamageMarketing'
import { CheckCircle, Clock, Shield } from 'lucide-react'
import type { LeadServiceValue } from '@/lib/denverServicePageConfig'

function mapServiceSlugToLeadService(slug: string): LeadServiceValue | undefined {
  const m: Record<string, LeadServiceValue> = {
    'hardwood-installation': 'hardwood-installation',
    'hardwood-refinishing': 'hardwood-refinishing',
    'water-damage-services': 'water-damage',
    stairs: 'custom-stairs',
    'vinyl-flooring': 'lvp-installation',
    laminate: 'laminate',
    'tile-flooring': 'not-sure',
    'epoxy-flooring': 'not-sure',
    'floor-refinishing': 'hardwood-refinishing',
    'flooring-repairs': 'not-sure',
    'commercial-flooring': 'not-sure',
    'residential-flooring': 'not-sure',
    'hardwood-flooring': 'hardwood-installation',
    'extend-existing-hardwood': 'hardwood-installation',
    'screen-and-coat': 'hardwood-refinishing',
    'self-leveling': 'not-sure',
  }
  return m[slug]
}

/** Split long service copy: top block stays beside the form; rest renders below on a fold. */
const DESCRIPTION_FOLD = /\n\n---\n\n/

function splitServiceDescription(description: string): { hero: string; extended: string } {
  const parts = description.split(DESCRIPTION_FOLD)
  if (parts.length < 2) {
    return { hero: description.trim(), extended: '' }
  }
  return {
    hero: parts[0].trim(),
    extended: parts.slice(1).join('\n\n---\n\n').trim(),
  }
}

function descriptionToHtml(description: string) {
  return description
    .split(/\n\n+/)
    .map((block) => `<p class="mb-4 last:mb-0">${block.replace(/\n/g, '<br />')}</p>`)
    .join('')
}

function plainTextForSchema(text: string, maxLen: number): string {
  const plain = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (plain.length <= maxLen) return plain
  return `${plain.slice(0, maxLen - 1)}…`
}

/** Full-bleed hero backgrounds per service slug (local /public assets). */
const SERVICE_HERO_BG: Record<string, string> = {
  'hardwood-refinishing': '/assets/project1.jpg',
  'hardwood-installation': '/assets/project2.jpg',
  'water-damage-services': '/assets/project1.jpg',
  'extend-existing-hardwood': '/assets/project2.jpg',
  'screen-and-coat': '/assets/project3.jpg',
  'self-leveling': '/assets/project3.jpg',
  stairs: '/assets/project4.jpg',
  'hardwood-flooring': '/assets/project2.jpg',
  'vinyl-flooring': '/assets/project3.jpg',
  'tile-flooring': '/assets/project4.jpg',
  'epoxy-flooring': '/assets/project1.jpg',
  'floor-refinishing': '/assets/project1.jpg',
  'flooring-repairs': '/assets/project4.jpg',
  'commercial-flooring': '/assets/project2.jpg',
  'residential-flooring': '/assets/project3.jpg',
}

/** Service shape expected by this page (Prisma or static fallback). */
type ServiceForPage = {
  name: string
  slug: string
  description: string
  benefits: string
  process: string
  faqs: string
  published: boolean
  metaTitle: string | null
  metaDescription: string | null
  keywords: string | null
  enableFAQSchema: boolean
  enableServiceSchema: boolean
}

async function getServiceForPage(slug: string): Promise<ServiceForPage | null> {
  try {
    const fromDb = await prisma.service.findUnique({
      where: { slug },
    })
    if (fromDb && fromDb.published) return fromDb as unknown as ServiceForPage
  } catch {
    /* DB unavailable, use static fallback */
  }

  const fromStatic = getServiceBySlug(slug)
  if (fromStatic) {
    return {
      name: fromStatic.name,
      slug: fromStatic.slug,
      description: fromStatic.description,
      benefits: Array.isArray(fromStatic.benefits) ? JSON.stringify(fromStatic.benefits) : (fromStatic.benefits ?? '[]'),
      process: Array.isArray(fromStatic.process) ? JSON.stringify(fromStatic.process) : (fromStatic.process ?? '[]'),
      faqs: Array.isArray(fromStatic.faqs) ? JSON.stringify(fromStatic.faqs) : (fromStatic.faqs ?? '[]'),
      published: true,
      metaTitle: fromStatic.metaTitle ?? null,
      metaDescription: fromStatic.metaDescription ?? null,
      keywords: Array.isArray(fromStatic.keywords) ? fromStatic.keywords.join(', ') : (fromStatic.keywords ?? null),
      enableFAQSchema: fromStatic.enableFAQSchema ?? true,
      enableServiceSchema: fromStatic.enableServiceSchema ?? true,
    }
  }

  const fromMenu = menuServices.find((s) => s.href === `/services/${slug}` || s.href.replace('/services/', '') === slug)
  if (fromMenu) {
    return {
      name: fromMenu.name,
      slug: slug,
      description: fromMenu.shortDescription,
      benefits: '[]',
      process: '[]',
      faqs: '[]',
      published: true,
      metaTitle: null,
      metaDescription: null,
      keywords: null,
      enableFAQSchema: false,
      enableServiceSchema: true,
    }
  }

  return null
}

export async function generateStaticParams() {
  try {
    const services = await prisma.service.findMany({
      where: { published: true },
      select: { slug: true },
    })
    return services.map((service) => ({ slug: service.slug }))
  } catch {
    const staticSlugs = getAllServiceSlugs().map((slug) => ({ slug }))
    const menuSlugs = menuServices.map((s) => ({ slug: s.href.replace(/^\/services\//, '') }))
    return [...staticSlugs, ...menuSlugs]
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  if (!params?.slug) return {}
  const service = await getServiceForPage(params.slug)
  if (!service) return {}
  return generateSEOMetadata({
    title: service.metaTitle || service.name,
    description: service.metaDescription || service.description,
    keywords: service.keywords ? service.keywords.split(',').map((k) => k.trim()) : undefined,
    canonical: `/services/${service.slug}`,
  })
}

export default async function ServicePage({ params }: { params: { slug: string } }) {
  if (!params?.slug) notFound()
  const service = await getServiceForPage(params.slug)
  if (!service) notFound()

  const benefits = JSON.parse(service.benefits || '[]')
  const process = JSON.parse(service.process || '[]')
  const faqs = JSON.parse(service.faqs || '[]')

  const serviceProjects = portfolioProjects.filter((p) => p.serviceType === service.name)

  const { hero: heroDescription, extended: extendedDescription } = splitServiceDescription(service.description)
  const hasBelowFold = extendedDescription.length > 0
  const isHardwoodInstallationLayout = service.slug === 'hardwood-installation'
  const isWaterDamageLayout = service.slug === 'water-damage-services'
  const isExtendExistingHardwoodLayout = service.slug === 'extend-existing-hardwood'
  const isScreenAndCoatLayout = service.slug === 'screen-and-coat'
  const isSelfLevelingLayout = service.slug === 'self-leveling'
  const isCustomStairsLayout = service.slug === 'stairs'
  const usesCustomMarketingLayout =
    isHardwoodInstallationLayout ||
    isWaterDamageLayout ||
    isExtendExistingHardwoodLayout ||
    isScreenAndCoatLayout ||
    isSelfLevelingLayout ||
    isCustomStairsLayout
  const heroStretch = hasBelowFold || usesCustomMarketingLayout

  const faqsForPage = isWaterDamageLayout
    ? waterDamageFaqs
    : isExtendExistingHardwoodLayout
      ? extendExistingHardwoodFaqs
      : isScreenAndCoatLayout
        ? screenAndCoatFaqs
        : isSelfLevelingLayout
          ? selfLevelingFaqs
          : isCustomStairsLayout
            ? customStairsFaqs
            : faqs

  const faqsForDisplay =
    faqsForPage.length > 0 ? faqsForPage : getDefaultServicePageFaqs(service.name)

  const serviceDescriptionForSchema =
    service.metaDescription?.trim() ||
    plainTextForSchema(hasBelowFold ? heroDescription : service.description, 500)

  const serviceSchemaRecord = buildDenverServiceSchema({
    serviceName: service.name,
    description: serviceDescriptionForSchema,
    serviceSlug: service.slug,
  })

  const faqPageSchema = buildFaqPageSchema(faqsForDisplay)

  const marketingFaqSectionTitle = isWaterDamageLayout
    ? waterDamageFaqSectionTitle
    : isExtendExistingHardwoodLayout
      ? extendExistingHardwoodFaqSectionTitle
      : isScreenAndCoatLayout
        ? screenAndCoatFaqSectionTitle
        : isSelfLevelingLayout
          ? selfLevelingFaqSectionTitle
          : null

  const customHero =
    service.slug === 'water-damage-services'
      ? waterDamageHero
      : service.slug === 'extend-existing-hardwood'
        ? extendExistingHardwoodHero
        : service.slug === 'screen-and-coat'
          ? screenAndCoatHero
          : service.slug === 'self-leveling'
            ? selfLevelingHero
            : service.slug === 'stairs'
              ? customStairsHero
              : null

  const finalCtaCopy = isWaterDamageLayout
    ? waterDamageFinalCta
    : isExtendExistingHardwoodLayout
      ? extendExistingHardwoodFinalCta
      : isScreenAndCoatLayout
        ? screenAndCoatFinalCta
        : isSelfLevelingLayout
          ? selfLevelingFinalCta
          : isCustomStairsLayout
            ? customStairsFinalCta
            : null

  const heroImageSrc = SERVICE_HERO_BG[service.slug] ?? '/assets/project1.jpg'
  const heroImageAlt = `${service.name} — Summit Flooring`

  return (
    <>
      {service.enableServiceSchema && <JsonLd schema={serviceSchemaRecord} />}
      <JsonLd schema={faqPageSchema} />
      <div className="bg-white">
        {isHardwoodInstallationLayout ? (
          <HardwoodInstallationMarketingSections />
        ) : (
          <PremiumHeroSection imageSrc={heroImageSrc} imageAlt={heroImageAlt}>
            <div className="max-w-2xl">
              <PremiumHeroGlassPanel
                className={`min-w-0 flex w-full flex-col ${heroStretch ? 'lg:min-h-0' : ''}`}
              >
                {customHero ? (
                  <>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
                      {customHero.kicker}
                    </p>
                    <h1 className="mb-4 text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">
                      {customHero.headline}
                    </h1>
                    <p className="mb-3 text-lg font-medium leading-relaxed text-primary sm:text-xl">
                      {customHero.subheadline}
                    </p>
                    <p className="mb-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                      {customHero.supporting}
                    </p>
                    <p className="mb-8 text-base leading-relaxed text-gray-600 sm:text-[17px]">
                      {customHero.tertiary}
                    </p>
                    <div className={`mt-auto flex flex-col gap-4 sm:flex-row ${heroStretch ? 'pt-2' : ''}`}>
                      <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg shadow-lg">
                        Get Free Estimate
                      </CTA>
                      <a
                        href={SITE_PHONE_TEL}
                        className="cta-button-secondary flex items-center justify-center gap-2 px-8 py-4 text-lg shadow-lg"
                      >
                        Speak With a Specialist
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
                      Summit Flooring
                    </p>
                    <h1 className="mb-2 text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">
                      {service.slug === 'hardwood-refinishing' ? 'Hardwood Refinishing' : service.name}
                    </h1>
                    {service.slug === 'hardwood-refinishing' && (
                      <p className="mb-5 text-xl font-semibold text-primary sm:text-2xl">
                        Bring Your Wood Floors Back to Life
                      </p>
                    )}
                    <div
                      className={`mb-8 max-w-none text-gray-700 [&_p]:mb-3 [&_p]:text-gray-600 [&_p:last-child]:mb-0 ${
                        hasBelowFold ? 'text-base sm:text-lg leading-relaxed' : 'text-lg sm:text-xl leading-relaxed'
                      }`}
                      dangerouslySetInnerHTML={{
                        __html: descriptionToHtml(hasBelowFold ? heroDescription : service.description),
                      }}
                    />
                    <div className={`flex flex-col gap-4 sm:flex-row ${hasBelowFold ? 'mt-auto pt-2' : ''}`}>
                      <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg shadow-lg">
                        Get Free Estimate
                      </CTA>
                      <a
                        href={SITE_PHONE_TEL}
                        className="cta-button-secondary flex items-center justify-center gap-2 px-8 py-4 text-lg shadow-lg"
                      >
                        Call {SITE_PHONE_DISPLAY}
                      </a>
                    </div>
                  </>
                )}
              </PremiumHeroGlassPanel>
              <div className="mt-8 lg:hidden">
                <PremiumHeroGlassPanel>
                  <h2 className="mb-2 text-xl font-bold text-primary sm:text-2xl">
                    Get your free estimate
                  </h2>
                  <p className="mb-4 text-sm text-gray-600">
                    We&apos;ll respond quickly — no obligation.
                  </p>
                  <HeroLeadForm
                    defaultService={mapServiceSlugToLeadService(service.slug)}
                    formId={`mobile-legacy-${service.slug}`}
                  />
                </PremiumHeroGlassPanel>
              </div>
            </div>
          </PremiumHeroSection>
        )}

        {!isHardwoodInstallationLayout && (isWaterDamageLayout ? (
          <WaterDamageMarketingSections />
        ) : isExtendExistingHardwoodLayout ? (
          <ExtendExistingHardwoodMarketingSections />
        ) : isScreenAndCoatLayout ? (
          <ScreenAndCoatMarketingSections />
        ) : isSelfLevelingLayout ? (
          <SelfLevelingMarketingSections />
        ) : isCustomStairsLayout ? (
          <CustomStairsMarketingSections />
        ) : (
          hasBelowFold && (
            <ServiceExtendedContent
              extended={extendedDescription}
              eyebrow={
                service.slug === 'hardwood-refinishing'
                  ? 'Why refinishing & what to expect'
                  : 'What to expect'
              }
            />
          )
        ))}

        {/* Benefits Section */}
        {!usesCustomMarketingLayout && (
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
              {service.slug === 'hardwood-refinishing'
                ? 'Benefits of Hardwood Refinishing'
                : `Benefits of ${service.name}`}
            </h2>
            {!hasBelowFold && (
              <div className="prose prose-lg max-w-none mb-8">
                <div dangerouslySetInnerHTML={{ __html: service.description.replace(/\n/g, '<br />') }} />
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Process Section */}
        {!usesCustomMarketingLayout && (
        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={`${service.slug === 'hardwood-refinishing' ? 'lg:grid lg:grid-cols-2 lg:gap-12 lg:items-stretch' : ''}`}>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                  {service.slug === 'hardwood-refinishing'
                    ? 'How Our Refinishing Process Works'
                    : 'Our Installation Process'}
                </h2>
                <p className="text-lg text-gray-600 mb-12">
                  {service.slug === 'hardwood-refinishing'
                    ? 'We follow a professional, step-by-step process to guarantee high-quality results:'
                    : 'We follow a proven process to ensure quality results every time'}
                </p>
                <div className="space-y-8">
                  {process.map((step: any) => (
                    <div key={step.step} className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          {step.title}
                        </h3>
                        <p className="text-gray-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {service.slug === 'hardwood-refinishing' && (
                <div className="mt-10 lg:mt-0 relative w-full min-h-[52vh] lg:min-h-[min(85vh,720px)]">
                  <div className="absolute inset-0 overflow-hidden rounded-xl shadow-lg">
                    <Image
                      src="https://placehold.co/800x600/e8e4e0/c4b8a8?text=Hardwood+Refinishing"
                      alt="Hardwood floor refinishing"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={false}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
        )}

        {/* Why Choose Us Section */}
        {!usesCustomMarketingLayout && (
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
              Why Choose Us for {service.name}?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <Clock className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  Experienced Team
                </h3>
                <p className="text-gray-600">
                  Our certified installers have years of experience with {service.name.toLowerCase()}
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <Shield className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  Warranty Protected
                </h3>
                <p className="text-gray-600">
                  All our installations come with comprehensive warranties
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <CheckCircle className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  Quality Materials
                </h3>
                <p className="text-gray-600">
                  We only work with trusted suppliers and premium materials
                </p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* FAQs Section (above portfolio gallery) — click per item to expand answer */}
        {faqsForDisplay.length > 0 && (
          <section className="border-t border-gray-100 bg-gray-50 py-16 lg:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">
                {marketingFaqSectionTitle ?? 'Frequently Asked Questions'}
              </h2>
              <ServiceFAQAccordion faqs={faqsForDisplay} />
            </div>
          </section>
        )}

        {/* Portfolio projects for this service */}
        {serviceProjects.length > 0 && (
          <section className="py-16 lg:py-24 border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                Our work in {service.name}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Sample projects for this service. Request an estimate if something similar fits your home.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceProjects.slice(0, 6).map((project) => (
                  <Link
                    key={project.id}
                    href="/free-estimate"
                    className="group bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg hover:border-primary/10 transition-all"
                  >
                    <div className="relative min-h-[48vh] w-full overflow-hidden bg-bg-light sm:min-h-[320px] lg:min-h-[360px]">
                      <Image
                        src={portfolioCoverImage(project)}
                        alt={project.title}
                        fill
                        unoptimized={/\.heic$/i.test(portfolioCoverImage(project))}
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-primary group-hover:text-primary-600 transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-light mt-1">{project.city}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="mt-6">
                <Link href="/free-estimate" className="text-primary font-medium hover:underline">
                  Request a free estimate →
                </Link>
              </p>
            </div>
          </section>
        )}

        <ServiceAreasSection />

        {isHardwoodInstallationLayout ? (
          <ImFinalCtaBand
            headline={hardwoodFinalCta.headline}
            body={hardwoodFinalCta.sub}
            primaryLabel={hardwoodFinalCta.cta}
            secondaryLabel="Speak With a Specialist"
            secondaryHref={SITE_PHONE_TEL}
          />
        ) : (
          <section className="bg-primary py-16 text-white lg:py-24">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
              <h2 className="mb-4 text-3xl font-bold text-secondary sm:text-4xl">
                {finalCtaCopy
                  ? finalCtaCopy.headline
                  : service.slug === 'hardwood-refinishing'
                    ? 'Ready to Transform Your Floors?'
                    : 'Ready to Get Started?'}
              </h2>
              <p className="mb-8 text-xl text-primary-100">
                {finalCtaCopy
                  ? finalCtaCopy.sub
                  : service.slug === 'hardwood-refinishing'
                    ? "Tell us about your project — rooms, timeline, pets, or ideas you already have. Our team will contact you within 1 business day to review your floors, walk you through the process, and provide a clear, no-pressure estimate."
                    : `Get a free estimate for your ${service.name.toLowerCase()} project today.`}
              </p>
              <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg font-semibold">
                {finalCtaCopy ? finalCtaCopy.cta : 'Get Free Estimate'}
              </CTA>
            </div>
          </section>
        )}
      </div>
    </>
  )
}
