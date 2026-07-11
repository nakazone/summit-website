import { Metadata } from 'next'
import Link from 'next/link'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { PremiumHeroGlassPanel, PremiumHeroSection } from '@/components/marketing/PremiumHeroSection'
import { CTA } from '@/components/ui/CTA'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Flooring Types',
  description: 'Explore our flooring options: site-finished wood, pre-finished wood, luxury vinyl, and laminate. Find the perfect floor for your home.',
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
      <PremiumHeroSection
        imageSrc="/assets/project2.jpg"
        imageAlt="Beautiful hardwood and luxury flooring in a Colorado home"
      >
        <PremiumHeroGlassPanel className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
            Summit Flooring
          </p>
          <h1 className="text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">Flooring Types</h1>
          <p className="mt-4 text-xl font-semibold leading-snug text-primary sm:text-2xl">
            Explore our range of flooring options for your home or project.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg">
            Site-finished wood, pre-finished hardwood, luxury vinyl, and laminate — professional installation across
            the Denver metro and Front Range.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg shadow-lg">
              Get Free Estimate
            </CTA>
          </div>
        </PremiumHeroGlassPanel>
      </PremiumHeroSection>

      <section className="border-t border-gray-100 pb-16 lg:pb-24 pt-12 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flooringTypes.map((item) => (
              <Link
                key={item.slug}
                href={`/flooring/${item.slug}`}
                className="block bg-bg-light rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <h2 className="text-xl font-bold text-primary group-hover:text-primary-600 transition-colors">
                  {item.name}
                </h2>
                <span className="inline-block mt-2 text-sm font-medium text-primary group-hover:underline">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
