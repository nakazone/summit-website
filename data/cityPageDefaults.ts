/**
 * Default SEO and body copy for city landing pages when Prisma fields are empty.
 * Keeps /service-areas/[slug] and /flooring-installer-[city] substantive without DB edits.
 */

export type CitySeoSource = {
  name: string
  slug: string
  state: string
  metaTitle: string | null
  metaDescription: string | null
  keywords: string | null
}

export function resolveServiceAreaSeo(city: CitySeoSource) {
  const title =
    city.metaTitle?.trim() ||
    `Flooring Installation & Refinishing in ${city.name}, ${city.state} | Summit Flooring`
  const description =
    city.metaDescription?.trim() ||
    `Summit Flooring serves ${city.name}, ${city.state} with hardwood installation and refinishing, luxury vinyl, laminate, stairs, repairs, and more. Quality workmanship, clean job sites, and free estimates across the Denver metro.`
  const keywords = city.keywords?.trim()
    ? city.keywords.split(',').map((k) => k.trim())
    : [
        `flooring ${city.name}`,
        `flooring installation ${city.name}`,
        `hardwood floors ${city.name} ${city.state}`,
        `flooring contractor ${city.name}`,
        'Summit Flooring',
        'Denver metro flooring',
      ]
  return { title, description, keywords }
}

export function resolveInstallerSeo(city: CitySeoSource) {
  const title =
    city.metaTitle?.trim() ||
    `Flooring Installer in ${city.name}, ${city.state} | Summit Flooring`
  const description =
    city.metaDescription?.trim() ||
    `Professional flooring installation in ${city.name}, ${city.state}. Hardwood, vinyl, laminate, refinishing, and repairs. Local crew, clear estimates, and work backed by our workmanship warranty.`
  const keywords = city.keywords?.trim()
    ? city.keywords.split(',').map((k) => k.trim())
    : [
        `flooring installer ${city.name}`,
        `flooring installation ${city.name} ${city.state}`,
        `hardwood installer ${city.name}`,
        'Summit Flooring',
      ]
  return { title, description, keywords }
}

export function getServiceAreaIntroParagraphs(name: string, state: string): string[] {
  return [
    `Looking for trusted flooring professionals in ${name}? Summit Flooring works with homeowners and businesses throughout ${name}, ${state}, and the wider Denver metropolitan area.`,
    `We install and refinish site-finished and pre-finished hardwood, luxury vinyl plank and tile, laminate, and more — plus stairs, repairs, water-damage help, and subfloor prep when your project needs it.`,
    `Every job gets careful planning, protected surroundings, and straightforward communication so you know what to expect from walkthrough to final walk-through.`,
  ]
}

export const cityServiceAreaTrustPoints: { title: string; body: string }[] = [
  {
    title: 'Local, full-service crew',
    body: 'We live and work in the same communities we serve, with crews equipped for installs and refinishing across the Front Range.',
  },
  {
    title: 'Clear estimates, no pressure',
    body: 'We help you compare options that fit your space and budget — then document scope so there are fewer surprises mid-project.',
  },
  {
    title: 'Workmanship warranty',
    body: 'We stand behind our installation work with a one-year limited workmanship warranty so you can move forward with confidence.',
  },
]
