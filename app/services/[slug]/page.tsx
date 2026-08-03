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
import { HeroLeadForm } from '@/components/HeroLeadForm'
import { ServiceFAQAccordion } from '@/components/marketing/ServiceFAQAccordion'
import { ServiceExtendedContent } from '@/components/marketing/ServiceExtendedContent'
import { HardwoodInstallationMarketingSections } from '@/components/marketing/HardwoodInstallationMarketingSections'
import {
  ImAngularCard,
  ImCheckList,
  ImFinalCtaBand,
  ImHeading,
  ImHeroActions,
  ImIconBadge,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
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
  const heroHeadline = customHero
    ? customHero.headline
    : service.slug === 'hardwood-refinishing'
      ? 'Hardwood Refinishing'
      : service.name
  const heroKicker = customHero?.kicker ?? 'Summit Flooring'
  const finalHeadline = finalCtaCopy
    ? finalCtaCopy.headline
    : isHardwoodInstallationLayout
      ? hardwoodFinalCta.headline
      : service.slug === 'hardwood-refinishing'
        ? 'Ready to Transform Your Floors?'
        : 'Ready to Get Started?'
  const finalBody = finalCtaCopy
    ? finalCtaCopy.sub
    : isHardwoodInstallationLayout
      ? hardwoodFinalCta.sub
      : service.slug === 'hardwood-refinishing'
        ? 'Tell us about your project — rooms, timeline, pets, or ideas you already have. Our team will contact you within 1 business day to review your floors, walk you through the process, and provide a clear, no-pressure estimate.'
        : `Get a free estimate for your ${service.name.toLowerCase()} project today.`
  const finalPrimary = finalCtaCopy
    ? finalCtaCopy.cta
    : isHardwoodInstallationLayout
      ? hardwoodFinalCta.cta
      : 'Get Free Estimate'

  return (
    <>
      {service.enableServiceSchema && <JsonLd schema={serviceSchemaRecord} />}
      <JsonLd schema={faqPageSchema} />
      <div className="bg-white">
        {isHardwoodInstallationLayout ? (
          <HardwoodInstallationMarketingSections />
        ) : (
          <>
            <InternalPageHero
              imageSrc={heroImageSrc}
              imageAlt={heroImageAlt}
              kicker={heroKicker}
              headline={heroHeadline}
            >
              {customHero ? (
                <>
                  <p className="text-xl font-medium text-primary">{customHero.subheadline}</p>
                  <p>{customHero.supporting}</p>
                  <p className="text-primary/70">{customHero.tertiary}</p>
                  <ImHeroActions
                    primaryLabel="Get Free Estimate"
                    secondaryLabel="Speak With a Specialist"
                    secondaryHref={SITE_PHONE_TEL}
                  />
                </>
              ) : (
                <>
                  {service.slug === 'hardwood-refinishing' ? (
                    <p className="text-xl font-medium text-primary">
                      Bring Your Wood Floors Back to Life
                    </p>
                  ) : null}
                  <div
                    className="text-left [&_p]:mb-3 [&_p:last-child]:mb-0"
                    dangerouslySetInnerHTML={{
                      __html: descriptionToHtml(hasBelowFold ? heroDescription : service.description),
                    }}
                  />
                  <ImHeroActions
                    primaryLabel="Get Free Estimate"
                    secondaryLabel={`Call ${SITE_PHONE_DISPLAY}`}
                    secondaryHref={SITE_PHONE_TEL}
                  />
                </>
              )}
            </InternalPageHero>
            <div className="border-b border-primary/10 bg-[#f7f3ec] px-4 py-8 lg:hidden">
              <div className="mx-auto max-w-md">
                <h2 className="mb-2 text-xl font-bold text-primary">Get your free estimate</h2>
                <p className="mb-4 text-sm text-primary/70">We&apos;ll respond quickly — no obligation.</p>
                <HeroLeadForm
                  defaultService={mapServiceSlugToLeadService(service.slug)}
                  formId={`mobile-legacy-${service.slug}`}
                />
              </div>
            </div>
          </>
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
          <ImSection>
            <ImHeading
              label="Benefits"
              title={
                service.slug === 'hardwood-refinishing'
                  ? 'Benefits of Hardwood Refinishing'
                  : `Benefits of ${service.name}`
              }
            />
            {!hasBelowFold && (
              <div
                className="prose prose-lg mt-8 max-w-none"
                dangerouslySetInnerHTML={{ __html: service.description.replace(/\n/g, '<br />') }}
              />
            )}
            <div className="mt-10 max-w-3xl">
              <ImCheckList items={benefits} />
            </div>
          </ImSection>
        )}

        {/* Process Section */}
        {!usesCustomMarketingLayout && (
          <ImSection tone="warm">
            <div
              className={
                service.slug === 'hardwood-refinishing'
                  ? 'lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-12'
                  : ''
              }
            >
              <div>
                <ImHeading
                  label="Process"
                  title={
                    service.slug === 'hardwood-refinishing'
                      ? 'How Our Refinishing Process Works'
                      : 'Our Installation Process'
                  }
                  intro={
                    service.slug === 'hardwood-refinishing'
                      ? 'We follow a professional, step-by-step process to guarantee high-quality results:'
                      : 'We follow a proven process to ensure quality results every time'
                  }
                />
                <div className="mt-10 space-y-5">
                  {process.map((step: { step: number; title: string; description: string }) => (
                    <ImAngularCard key={step.step} delayMs={40 + step.step * 40}>
                      <div className="flex gap-4">
                        <ImIconBadge>
                          <span className="text-sm font-bold">{step.step}</span>
                        </ImIconBadge>
                        <div>
                          <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-text-light">{step.description}</p>
                        </div>
                      </div>
                    </ImAngularCard>
                  ))}
                </div>
              </div>
              {service.slug === 'hardwood-refinishing' && (
                <div className="relative mt-10 min-h-[52vh] w-full lg:mt-0 lg:min-h-[min(85vh,720px)]">
                  <div
                    className="absolute inset-0 overflow-hidden shadow-lg"
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
                    }}
                  >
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
          </ImSection>
        )}

        {/* Why Choose Us Section */}
        {!usesCustomMarketingLayout && (
          <ImSection>
            <ImHeading label="Why Summit" title={`Why Choose Us for ${service.name}?`} />
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              <ImAngularCard delayMs={40}>
                <ImIconBadge>
                  <Clock className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <h3 className="text-lg font-bold text-primary">Experienced Team</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-light">
                  Our certified installers have years of experience with {service.name.toLowerCase()}
                </p>
              </ImAngularCard>
              <ImAngularCard delayMs={80}>
                <ImIconBadge>
                  <Shield className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <h3 className="text-lg font-bold text-primary">Warranty Protected</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-light">
                  All our installations come with comprehensive warranties
                </p>
              </ImAngularCard>
              <ImAngularCard delayMs={120}>
                <ImIconBadge>
                  <CheckCircle className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <h3 className="text-lg font-bold text-primary">Quality Materials</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-light">
                  We only work with trusted suppliers and premium materials
                </p>
              </ImAngularCard>
            </div>
          </ImSection>
        )}

        {/* FAQs Section (above portfolio gallery) — click per item to expand answer */}
        {faqsForDisplay.length > 0 && (
          <ImSection tone="warm">
            <ImHeading title={marketingFaqSectionTitle ?? 'Frequently Asked Questions'} />
            <div className="mx-auto mt-8 max-w-3xl sm:mx-0">
              <ServiceFAQAccordion faqs={faqsForDisplay} />
            </div>
          </ImSection>
        )}

        {/* Portfolio projects for this service */}
        {serviceProjects.length > 0 && (
          <ImSection>
            <ImHeading
              label="Projects"
              title={`Our work in ${service.name}`}
              intro="Sample projects for this service. Request an estimate if something similar fits your home."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {serviceProjects.slice(0, 6).map((project) => (
                <Link
                  key={project.id}
                  href="/free-estimate"
                  className="group overflow-hidden border border-primary/10 bg-white shadow-md transition-all hover:border-secondary/50 hover:shadow-lg"
                  style={{
                    clipPath:
                      'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
                  }}
                >
                  <div className="relative min-h-[48vh] w-full overflow-hidden bg-bg-light sm:min-h-[320px] lg:min-h-[360px]">
                    <Image
                      src={portfolioCoverImage(project)}
                      alt={project.title}
                      fill
                      unoptimized={/\.heic$/i.test(portfolioCoverImage(project))}
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-2 font-bold text-primary transition-colors group-hover:text-primary-600">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-light">{project.city}</p>
                  </div>
                </Link>
              ))}
            </div>
            <p className="mt-6">
              <Link href="/free-estimate" className="font-medium text-primary hover:underline">
                Request a free estimate →
              </Link>
            </p>
          </ImSection>
        )}

        <ServiceAreasSection />

        <ImFinalCtaBand
          headline={finalHeadline}
          body={finalBody}
          primaryLabel={finalPrimary}
          secondaryLabel="Speak With a Specialist"
          secondaryHref={SITE_PHONE_TEL}
        />
      </div>
    </>
  )
}
