import Link from 'next/link'
import { Hero } from '@/components/marketing/Hero'
import { Services } from '@/components/marketing/Services'
import { AboutUs } from '@/components/marketing/AboutUs'
import { Testimonials } from '@/components/marketing/Testimonials'
import { WhyChooseUs } from '@/components/marketing/WhyChooseUs'
import { ContactSection } from '@/components/marketing/ContactSection'
import { CTA } from '@/components/ui/CTA'
import { JsonLd } from '@/components/JsonLd'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'
import { buildHomepageFlooringContractorSchema } from '@/lib/schemas/flooringContractorHomepage'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { LOCATION_CITY_SLUGS, LOCATION_DATA } from '@/lib/locationData'

export const metadata = generateSEOMetadata({
  title: 'Denver Hardwood, LVP & Floor Refinishing | Summit Flooring',
  description:
    'Hardwood install, sanding, refinishing, LVP & engineered flooring for Denver homeowners & investors. ~40 mi service radius. Free estimate — call or book online.',
  keywords: [
    'hardwood flooring Denver',
    'floor refinishing Denver',
    'LVP installation Denver',
    'flooring contractor Colorado',
  ],
  canonical: '/',
  useTitleAndDescriptionAsFull: true,
})

export default function HomePage() {
  const flooringContractorSchema = buildHomepageFlooringContractorSchema()

  return (
    <>
      <JsonLd schema={flooringContractorSchema} />
      <Hero />
      <AboutUs />
      <Services />

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">Our Recent Projects</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-text-light">
            Drag the slider on each photo to compare before and after.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
            <BeforeAfterSlider
              beforeSrc="/assets/portfolio/beforeafter/1before.png"
              afterSrc="/assets/portfolio/beforeafter/1after.png"
              beforeAlt="Floor before refinishing"
              afterAlt="Floor after refinishing"
              projectLabel="Hardwood refinishing"
            />
            <BeforeAfterSlider
              beforeSrc="/assets/portfolio/beforeafter/2before.png"
              afterSrc="/assets/portfolio/beforeafter/2after.png"
              beforeAlt="Room before new flooring"
              afterAlt="Room after new flooring"
              projectLabel="New flooring installation"
            />
            <BeforeAfterSlider
              beforeSrc="/assets/portfolio/beforeafter/3before.png"
              afterSrc="/assets/portfolio/beforeafter/3after.png"
              beforeAlt="Floor before installation"
              afterAlt="Floor after installation"
              projectLabel="LVP and waterproof options"
            />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex text-base font-bold text-primary hover:underline"
            >
              See All Projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary to-primary-600 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-secondary sm:text-4xl">Estimate your project cost</h2>
          <p className="mb-8 text-xl text-white/90">
            Get a ballpark number before you call—answer a few quick questions on our dedicated page.
          </p>
          <CTA href="/calculator" variant="secondary" className="px-8 py-4 text-lg">
            Open calculator
          </CTA>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
            Cities we serve
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-text-light">
            Tap a city for local flooring info and how we work in your area.
          </p>
          <nav
            className="mt-10 flex flex-wrap justify-center gap-3"
            aria-label="Denver metro cities we serve"
          >
            {LOCATION_CITY_SLUGS.map((slug) => (
              <Link
                key={slug}
                href={`/locations/${slug}`}
                className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-800 transition hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                {LOCATION_DATA[slug].name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
      <section className="bg-gradient-to-br from-primary to-primary-600 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-secondary sm:text-4xl">Ready to Transform Your Floors?</h2>
          <p className="mb-8 text-xl text-white/90">
            Get a free estimate today and see how we can help bring your vision to life.
          </p>
          <CTA href="/free-estimate" variant="secondary" className="px-8 py-4 text-lg">
            Get Free Estimate
          </CTA>
        </div>
      </section>
    </>
  )
}
