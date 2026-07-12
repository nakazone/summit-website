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

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="summit-section-label mb-3 block">Portfolio</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                Our Recent Projects
              </h2>
            </div>
            <p className="max-w-sm text-sm text-text-light sm:text-base">
              Drag the slider on each photo to compare before and after.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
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
          <div className="mt-10">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1 border-b-2 border-secondary pb-0.5 text-base font-bold text-primary hover:border-primary"
            >
              See All Projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 text-white lg:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/project2.jpg)' }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/88 to-primary/80" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="summit-section-label mb-4 block text-secondary">Calculator</span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Estimate your project cost
          </h2>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/75">
            Get a ballpark number before you call—answer a few quick questions on our dedicated page.
          </p>
          <CTA href="/calculator" variant="secondary" className="summit-hero-cta px-8 py-4 text-lg">
            Open calculator
          </CTA>
        </div>
      </section>

      <section className="bg-secondary-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-lg">
            <span className="summit-section-label mb-3 block">Service Areas</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              Cities we serve
            </h2>
            <div className="summit-accent-line mt-4" />
            <p className="mt-4 text-sm text-text-light sm:text-base">
              Tap a city for local flooring info and how we work in your area.
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-2"
            aria-label="Denver metro cities we serve"
          >
            {LOCATION_CITY_SLUGS.map((slug) => (
              <Link
                key={slug}
                href={`/locations/${slug}`}
                className="border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:border-secondary hover:bg-white hover:text-primary"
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
      <section className="relative overflow-hidden py-20 text-white lg:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/project1.jpg)' }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-primary/90 to-primary/85" aria-hidden />
        <div
          className="absolute bottom-0 left-0 right-0 h-20 opacity-80"
          style={{
            clipPath: 'polygon(0 100%, 0 30%, 25% 70%, 50% 20%, 75% 65%, 100% 25%, 100% 100%)',
            background: 'linear-gradient(to top, #1c1c1f, transparent)',
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="summit-section-label mb-4 block text-secondary">Start Your Climb</span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Transform Your Floors?
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/75">
            Get a free estimate today and see how we can help bring your vision to life.
          </p>
          <CTA href="/free-estimate" variant="secondary" className="summit-hero-cta px-8 py-4 text-lg">
            Get Free Estimate
          </CTA>
        </div>
      </section>
    </>
  )
}
