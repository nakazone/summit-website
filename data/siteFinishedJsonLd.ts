import { getSiteUrl, SITE_NAME } from '@/lib/siteConfig'
import { stainColors } from '@/data/stainColors'
import { woodSpecies } from '@/data/woodSpecies'

/** Primary FAQ entries for FAQPage JSON-LD on site-finished wood. */
export const siteFinishedPrimarySchemaFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'What is site-finished hardwood flooring?',
    answer:
      'Site-finished hardwood is installed raw, then sanded, stained, and sealed in your home. That on-site process creates a flat, seamless surface without factory bevels and allows custom color and sheen matched to your space.',
  },
  {
    question: 'What wood species do you install in Denver?',
    answer: `Summit Flooring installs and finishes many species common in Colorado homes, including ${woodSpecies
      .map((w) => w.name)
      .join(', ')}. We help you choose based on hardness, stability in dry climates, and the look you want.`,
  },
  {
    question: 'How many stain colors are available?',
    answer: `We offer ${stainColors.length} DuraSeal stain colors for visualization on this page (shown on White Oak). On-site samples on your actual wood are always recommended before the final application.`,
  },
  {
    question: 'How long does site-finished hardwood take to install?',
    answer:
      'Most residential projects take about 4–7 days from install through sanding, staining, and curing of finish, depending on square footage, repairs, number of coat cycles, and humidity. We give a written timeline after we see your space.',
  },
  {
    question: 'How much does site-finished hardwood flooring cost in Denver?',
    answer:
      'Cost depends on species, grade, plank width, subfloor condition, stain, and finish system. Contact Summit Flooring for a free estimate—we measure on site and quote materials and labor clearly for Denver and surrounding areas.',
  },
]

export function getSiteFinishedProductJsonLd(): Record<string, unknown> {
  const base = getSiteUrl()
  const url = `${base}/flooring/site-finished-wood`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Site-finished hardwood flooring (custom install & finish)',
    description:
      'Custom site-finished hardwood: species and grade selection, on-site sanding, DuraSeal stain options, and durable polyurethane finish. Installed across Denver, CO and the Front Range by Summit Flooring.',
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    category: 'Hardwood flooring',
    url,
    offers: {
      '@type': 'Offer',
      url: `${base}/free-estimate`,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: 'Project-based pricing; request a free estimate for your home.',
    },
  }
}
