import type { ReactNode } from 'react'
import Link from 'next/link'
import { generateFAQSchema } from '@/lib/schema'
import type { FaqItem } from '@/components/marketing/ServiceFAQAccordion'

export function FlooringPremiumShell({
  faqs,
  children,
  includeFaqJsonLd = true,
}: {
  faqs: FaqItem[]
  /** @deprecated Kept for call-site compatibility; gallery removed. */
  flooringPageTitle?: string
  /** @deprecated Kept for call-site compatibility; gallery removed. */
  slug?: string
  children: ReactNode
  /** When false, skip injecting FAQPage JSON-LD (use when the page supplies its own schema). */
  includeFaqJsonLd?: boolean
}) {
  const faqSchema = generateFAQSchema(faqs)

  return (
    <>
      {includeFaqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      ) : null}
      <div className="bg-white">
        {children}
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
