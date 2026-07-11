import { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { FlooringPremiumShell } from '@/components/flooring/FlooringPremiumShell'
import { SiteFinishedWoodContent } from '@/components/flooring/SiteFinishedWoodContent'
import { siteFinishedFaqs } from '@/data/siteFinishedWoodFlooringPage'
import { getSiteFinishedProductJsonLd, siteFinishedPrimarySchemaFaqs } from '@/data/siteFinishedJsonLd'
import { generateFAQSchema } from '@/lib/schema'

const PAGE_TITLE = 'Site-Finished Hardwood Flooring in Denver, CO | Summit Flooring'
const PAGE_DESCRIPTION =
  'Explore our full selection of wood species, grades, and stain colors for site-finished hardwood floors. Custom-installed and finished on-site in Denver, CO. Free estimates.'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: PAGE_TITLE },
    description: PAGE_DESCRIPTION,
    openGraph: {
      title: 'Site-Finished Hardwood Flooring | Summit Flooring Denver',
      description:
        'Choose from 8 wood species, 4 grades, and 36 DuraSeal stain colors. Summit Flooring installs and finishes site-finished hardwood on-site across Denver and surrounding areas.',
      images: [{ url: '/og-site-finished.jpg', width: 1200, height: 630 }],
    },
    alternates: {
      canonical: '/flooring/site-finished-wood',
    },
  }
}

const flooringPageTitle = 'Site-Finished Wood'
const slug = 'site-finished-wood'

const accordionFaqs = [...siteFinishedPrimarySchemaFaqs, ...siteFinishedFaqs]

export default function SiteFinishedWoodPage() {
  return (
    <>
      <JsonLd schema={generateFAQSchema(siteFinishedPrimarySchemaFaqs) as unknown as Record<string, unknown>} />
      <JsonLd schema={getSiteFinishedProductJsonLd() as unknown as Record<string, unknown>} />
      <FlooringPremiumShell
        faqs={accordionFaqs}
        flooringPageTitle={flooringPageTitle}
        slug={slug}
        includeFaqJsonLd={false}
      >
        <SiteFinishedWoodContent />
      </FlooringPremiumShell>
    </>
  )
}
