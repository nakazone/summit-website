import { Metadata } from 'next'
import Link from 'next/link'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import {
  ImAngularCard,
  ImHeading,
  ImHeroActions,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Flooring Types',
  description:
    'Explore our flooring options: site-finished wood, pre-finished wood, luxury vinyl, and laminate. Find the perfect floor for your home.',
  keywords: ['flooring types', 'wood flooring', 'luxury vinyl', 'laminate'],
})

const flooringTypes = [
  { name: 'Site-Finished Wood', slug: 'site-finished-wood' },
  { name: 'Pre-Finished Wood', slug: 'pre-finished-wood' },
  { name: 'Luxury Vinyl', slug: 'luxury-vinyl' },
  { name: 'Laminate', slug: 'laminate' },
]

export default function FlooringPage() {
  return (
    <div className="bg-white">
      <InternalPageHero
        imageSrc="/assets/project2.jpg"
        imageAlt="Beautiful hardwood and luxury flooring in a Colorado home"
        kicker="Summit Flooring"
        headline="Flooring Types"
      >
        <p className="text-xl font-medium text-primary">
          Explore our range of flooring options for your home or project.
        </p>
        <p>
          Site-finished wood, pre-finished hardwood, luxury vinyl, and laminate — professional
          installation across the Denver metro and Front Range.
        </p>
        <ImHeroActions
          primaryLabel="Get Free Estimate"
          secondaryLabel="Speak With a Specialist"
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <ImSection tone="warm">
        <ImHeading label="Options" title="Choose your floor" />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {flooringTypes.map((item, i) => (
            <ImAngularCard key={item.slug} delayMs={40 + i * 35}>
              <Link href={`/flooring/${item.slug}`} className="group block h-full">
                <h2 className="text-xl font-bold text-primary transition-colors group-hover:text-secondary-800">
                  {item.name}
                </h2>
                <span className="mt-3 inline-block text-sm font-semibold text-primary group-hover:underline">
                  Learn more →
                </span>
              </Link>
            </ImAngularCard>
          ))}
        </div>
      </ImSection>
    </div>
  )
}
