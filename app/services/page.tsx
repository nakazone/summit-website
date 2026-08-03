import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { menuServices } from '@/data/menuServices'
import {
  ImAngularCard,
  ImFinalCtaBand,
  ImHeading,
  ImHeroActions,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Flooring Services',
  description:
    'Comprehensive flooring services including hardwood, vinyl, tile, epoxy, refinishing, and repairs. Professional installation for residential and commercial properties.',
  keywords: ['flooring services', 'flooring installation', 'hardwood', 'vinyl', 'tile', 'epoxy'],
})

export const dynamic = 'force-dynamic'

export default async function ServicesPage() {
  let services: { name: string; slug: string; shortDescription: string }[]
  try {
    const fromDb = await prisma.service.findMany({
      where: { published: true },
      orderBy: { featured: 'desc' },
      select: { name: true, slug: true, shortDescription: true },
    })
    services = fromDb
  } catch {
    services = menuServices.map((s) => ({
      name: s.name,
      slug: s.href.replace('/services/', ''),
      shortDescription: s.shortDescription,
    }))
  }

  return (
    <div className="bg-white">
      <InternalPageHero
        imageSrc="/assets/project2.jpg"
        imageAlt="Professional flooring installation by Summit Flooring"
        kicker="Summit Flooring"
        headline="Our Flooring Services"
      >
        <p className="text-xl font-medium text-primary">
          Expert installation and care for every flooring project.
        </p>
        <p>
          From hardwood refinishing and installation to vinyl, tile, epoxy, and repairs — we help
          homeowners and investors across the Denver metro.
        </p>
        <ImHeroActions
          primaryLabel="Get Free Consultation"
          secondaryLabel="Speak With a Specialist"
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <ImSection tone="warm">
        <ImHeading label="Services" title="What we offer" />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ImAngularCard key={service.slug} delayMs={40 + i * 35}>
              <Link href={`/services/${service.slug}`} className="group block h-full">
                <h2 className="text-xl font-bold text-primary transition-colors group-hover:text-secondary-800">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-light">{service.shortDescription}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-primary group-hover:underline">
                  Learn More →
                </span>
              </Link>
            </ImAngularCard>
          ))}
        </div>
      </ImSection>

      <ImFinalCtaBand
        headline="Not Sure Which Service You Need?"
        body="Our experts can help you choose the perfect flooring solution for your space."
        primaryLabel="Get Free Consultation"
        secondaryLabel="Speak With a Specialist"
        secondaryHref={SITE_PHONE_TEL}
      />
    </div>
  )
}
