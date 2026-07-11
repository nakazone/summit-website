import type { ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { generateFAQSchema } from '@/lib/schema'
import { portfolioCoverImage, portfolioProjects } from '@/data/portfolioProjects'
import type { FaqItem } from '@/components/marketing/ServiceFAQAccordion'

export function FlooringPremiumShell({
  faqs,
  flooringPageTitle,
  slug,
  children,
  includeFaqJsonLd = true,
}: {
  faqs: FaqItem[]
  flooringPageTitle: string
  slug: string
  children: ReactNode
  /** When false, skip injecting FAQPage JSON-LD (use when the page supplies its own schema). */
  includeFaqJsonLd?: boolean
}) {
  const faqSchema = generateFAQSchema(faqs)
  const flooringProjects = portfolioProjects.filter((p) => p.flooringType === flooringPageTitle)

  return (
    <>
      {includeFaqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      ) : null}
      <div className="bg-white">
        {children}
        {flooringProjects.length > 0 && (
          <section className="border-t border-gray-100 py-16 lg:py-24 bg-bg-light">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-4 text-3xl font-bold text-primary sm:text-4xl">
                Our work in {flooringPageTitle}
              </h2>
              <p className="mb-8 text-lg text-text-light">
                Sample projects featuring {flooringPageTitle}. View the full portfolio filtered by this
                flooring type.
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {flooringProjects.slice(0, 6).map((project) => (
                  <Link
                    key={project.id}
                    href={`/portfolio?flooring=${slug}`}
                    className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md transition-all hover:border-primary/10 hover:shadow-lg"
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
                      <p className="mt-1 text-sm text-text-light">
                        {project.city} · {project.serviceType}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="mt-6">
                <Link href={`/portfolio?flooring=${slug}`} className="font-medium text-primary hover:underline">
                  View all {flooringPageTitle} projects →
                </Link>
              </p>
            </div>
          </section>
        )}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Link href="/flooring" className="font-medium text-primary hover:underline">
                ← Back to Flooring Types
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
