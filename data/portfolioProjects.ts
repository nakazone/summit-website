/**
 * Portfolio projects – gallery with filters by city, service type, flooring type, material, and stain color.
 * For each project, `images[0]` is always the cover / card image (the photo numbered 1 in the folder).
 */

export interface PortfolioProject {
  id: string
  title: string
  description: string
  /** Gallery photos in order; [0] must be the file numbered `… 1.*` (cover for grid + default in lightbox). */
  images: string[]
  city: string
  citySlug: string
  serviceType: string
  /** Flooring type – same values as the Flooring menu. */
  flooringType: string
  /** Wood/material species – e.g. Red Oak, White Oak, Hickory, Engineered. */
  material?: string
  /** Stain / finish color (hardwood); use N/A for vinyl, laminate, or unstained work. */
  stainColor: string
}

/** Cover image for grids / cards (always photo #1). */
export function portfolioCoverImage(project: PortfolioProject): string {
  return project.images[0]
}

/** Material options for filter (wood species, etc.). */
export const portfolioMaterialTypes = [
  'Red Oak',
  'White Oak',
  'Hickory',
  'Walnut',
  'Brazilian Cherry',
  'Maple',
  'Cherry',
  'Ash',
  'Engineered',
  'Other',
] as const

export const portfolioMaterialSlugToName: Record<string, string> = {
  'red-oak': 'Red Oak',
  'white-oak': 'White Oak',
  hickory: 'Hickory',
  walnut: 'Walnut',
  'brazilian-cherry': 'Brazilian Cherry',
  maple: 'Maple',
  cherry: 'Cherry',
  ash: 'Ash',
  engineered: 'Engineered',
  other: 'Other',
}

export const portfolioMaterialOptions: { name: string; slug: string }[] = (
  portfolioMaterialTypes as unknown as string[]
).map((name) => ({
  name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
}))

/** Stain / finish colors for hardwood portfolio filter. */
export const portfolioStainTypes = [
  'Natural',
  'Golden Oak',
  'Provincial',
  'Dark Walnut',
  'Ebony',
  'Special Walnut',
  'Weathered Oak',
  'English Chestnut',
  'Red Mahogany',
  'Early American',
  'Espresso',
  'Nutmeg',
  'Clear coat',
  'N/A',
] as const

export const portfolioStainSlugToName: Record<string, string> = {
  natural: 'Natural',
  'golden-oak': 'Golden Oak',
  provincial: 'Provincial',
  'dark-walnut': 'Dark Walnut',
  ebony: 'Ebony',
  'special-walnut': 'Special Walnut',
  'weathered-oak': 'Weathered Oak',
  'english-chestnut': 'English Chestnut',
  'red-mahogany': 'Red Mahogany',
  'early-american': 'Early American',
  espresso: 'Espresso',
  nutmeg: 'Nutmeg',
  'clear-coat': 'Clear coat',
  'not-applicable': 'N/A',
}

export const portfolioStainOptions: { name: string; slug: string }[] = (
  portfolioStainTypes as unknown as string[]
).map((name) => ({
  name,
  slug: name === 'N/A' ? 'not-applicable' : name.toLowerCase().replace(/\s+/g, '-'),
}))

/** Flooring types – same as the Flooring menu (Header). */
export const portfolioFlooringTypes = [
  'Site-Finished Wood',
  'Pre-Finished Wood',
  'Luxury Vinyl',
  'Laminate',
] as const

/** Flooring slug → name (matches /flooring/[slug]). Used for portfolio ↔ flooring page links. */
export const portfolioFlooringSlugToName: Record<string, string> = {
  'site-finished-wood': 'Site-Finished Wood',
  'pre-finished-wood': 'Pre-Finished Wood',
  'luxury-vinyl': 'Luxury Vinyl',
  laminate: 'Laminate',
}

/** Flooring options for filter (name + slug for URL). */
export const portfolioFlooringOptions: { name: string; slug: string }[] = (
  portfolioFlooringTypes as unknown as string[]
).map((name) => ({
  name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
}))

const PORTFOLIO_BASE = '/assets/portfolio'

function portfolioImages(folder: string, filenames: string[]): string[] {
  return filenames.map((f) => `${PORTFOLIO_BASE}/${folder}/${f}`)
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'engineered-castle-pines',
    title: 'Engineered hardwood — Castle Pines',
    description:
      'Engineered wide-plank installation with a durable factory finish, laid for consistent color and tight seams in a Castle Pines home.',
    images: portfolioImages('Engineered - Castle Pines', [
      'Engineered - Castle Pines 1.png',
      'Engineered - Castle Pines 2.png',
      'Engineered - Castle Pines 3.png',
      'Engineered - Castle Pines 4.png',
      'Engineered - Castle Pines 5.png',
      'Engineered - Castle Pines 6.png',
      'Engineered - Castle Pines 7.png',
      'Engineered - Castle Pines 8.png',
      'Engineered - Castle Pines 9.png',
      'Engineered - Castle Pines 10.png',
    ]),
    city: 'Castle Pines',
    citySlug: 'castle-pines',
    serviceType: 'Hardwood Installation',
    flooringType: 'Pre-Finished Wood',
    material: 'Engineered',
    stainColor: 'Natural',
  },
  {
    id: 'hickory-morrison-clear-coat',
    title: 'Hickory — Morrison (clear coat)',
    description: 'Hickory site-finished floors with a clear protective topcoat for a natural grain look in Morrison.',
    images: portfolioImages('Hickory - Morrison - Clear Coat', [
      'Hickory - Morrison - Clear Coat 1.png',
      'Hickory - Morrison - Clear Coat 2.png',
      'Hickory - Morrison - Clear Coat 3.png',
      'Hickory---Morrison---Clear-Coat-4.png',
      'Hickory - Morrison - Clear Coat 5.png',
      'Hickory - Morrison - Clear Coat 6.png',
      'Hickory - Morrison - Clear Coat 7.png',
    ]),
    city: 'Morrison',
    citySlug: 'morrison',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Hickory',
    stainColor: 'Clear coat',
  },
  {
    id: 'hickory-parker-clear-coat',
    title: 'Hickory — Parker (clear coat)',
    description: 'Hickory flooring with clear finish for durability and warm character in a Parker home.',
    images: portfolioImages('Hickory - Parker - Clear Coat', [
      'Hickory - Parker - Clear Coat 1.png',
      'Hickory - Parker - Clear Coat 2.png',
      'Hickory - Parker - Clear Coat 3.png',
      'Hickory - Parker - Clear Coat 4.png',
      'Hickory - Parker - Clear Coat 5.png',
      'Hickory - Parker - Clear Coat 6.png',
      'Hickory - Parker - Clear Coat 7.png',
      'Hickory - Parker - Clear Coat 8.png',
      'Hickory - Parker - Clear Coat 9.png',
      'Hickory - Parker - Clear Coat 10.png',
    ]),
    city: 'Parker',
    citySlug: 'parker',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Hickory',
    stainColor: 'Clear coat',
  },
  {
    id: 'red-oak-arvada-special-walnut',
    title: 'Red Oak — Arvada (Special Walnut)',
    description: 'Red oak floors stained Special Walnut for rich tone and even color in an Arvada residence.',
    images: portfolioImages('Red Oak - Arvada - Special Walnut', [
      'Red Oak - Arvada - Special Walnut 1.png',
      'Red Oak - Arvada - Special Walnut 2.png',
      'Red Oak - Arvada - Special Walnut 3.png',
      'Red Oak - Arvada - Special Walnut 4.png',
      'Red Oak - Arvada - Special Walnut 5.png',
      'Red Oak - Arvada - Special Walnut 6.png',
      'Red Oak - Arvada - Special Walnut 7.png',
    ]),
    city: 'Arvada',
    citySlug: 'arvada',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Special Walnut',
  },
  {
    id: 'red-oak-aurora-special-walnut',
    title: 'Red Oak — Aurora (Special Walnut)',
    description: 'Red oak with Special Walnut stain—open living areas and consistent sheen in Aurora.',
    images: portfolioImages('Red Oak - Aurora - Special Walnut', [
      'Red Oak - Aurora - Special Walnut 1.png',
      'Red Oak - Aurora - Special Walnut 2.png',
      'Red Oak - Aurora - Special Walnut 3.png',
      'Red Oak - Aurora - Special Walnut 4.png',
      'Red Oak - Aurora - Special Walnut 5.png',
      'Red Oak - Aurora - Special Walnut 6.png',
      'Red Oak - Aurora - Special Walnut 8.png',
      'Red Oak - Aurora - Special Walnut 9.png',
      'Red Oak - Aurora - Special Walnut 10.png',
      'Red Oak - Aurora - Special Walnut 11.png',
    ]),
    city: 'Aurora',
    citySlug: 'aurora',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Special Walnut',
  },
  {
    id: 'red-oak-boulder-nutmeg',
    title: 'Red Oak — Boulder (Nutmeg)',
    description: 'Red oak stained in a warm nutmeg tone for Boulder homeowners who wanted depth without going too dark.',
    images: portfolioImages('Red Oak - Boulder - Nutmag', [
      'Red Oak - Boulder - Nutmag 1.png',
      'Red Oak - Boulder - Nutmag 2.png',
      'Red Oak - Boulder - Nutmag 3.png',
      'Red Oak - Boulder - Nutmag 4.png',
      'Red Oak - Boulder - Nutmag 5.png',
      'Red Oak - Boulder - Nutmag 6.png',
      'Red Oak - Boulder - Nutmag 7.png',
      'Red Oak - Boulder - Nutmag 8.png',
      'Red Oak - Boulder - Nutmag 9.png',
      'Red Oak - Boulder - Nutmag 10.png',
      'Red Oak - Boulder - Nutmag 11.png',
    ]),
    city: 'Boulder',
    citySlug: 'boulder',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Nutmeg',
  },
  {
    id: 'red-oak-centennial-clear-coat',
    title: 'Red Oak — Centennial (clear coat)',
    description: 'Natural-leaning red oak with clear finish to highlight grain in a Centennial home.',
    images: portfolioImages('Red Oak - Centennial - Clear Coat', [
      'Red Oak - Centennial - Clear Coat 1.png',
      'Red Oak - Centennial - Clear Coat 2.png',
      'Red Oak - Centennial - Clear Coat 3.png',
      'Red Oak - Centennial - Clear Coat 4.png',
      'Red Oak - Centennial - Clear Coat 5.png',
      'Red Oak - Centennial - Clear Coat 6.png',
      'Red Oak - Centennial - Clear Coat 7.png',
      'Red Oak - Centennial - Clear Coat 8.png',
    ]),
    city: 'Centennial',
    citySlug: 'centennial',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Clear coat',
  },
  {
    id: 'red-oak-cherry-hills-clear-coat',
    title: 'Red Oak — Cherry Hills Village (clear coat)',
    description: 'Refined red oak with clear topcoat for a bright, timeless look in Cherry Hills Village.',
    images: portfolioImages('Red Oak - Cherry Hills Village - Clear Coat', [
      'Red Oak - Cherry Hills Village - Clear Coat 1.png',
      'Red Oak - Cherry Hills Village - Clear Coat 2.png',
      'Red Oak - Cherry Hills Village - Clear Coat 3.png',
      'Red Oak - Cherry Hills Village - Clear Coat 4.png',
      'Red Oak - Cherry Hills Village - Clear Coat 5.png',
      'Red-Oak---Cherry-Hills-Village---Clear-Coat-6.png',
    ]),
    city: 'Cherry Hills Village',
    citySlug: 'cherry-hills-village',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Clear coat',
  },
  {
    id: 'red-oak-fort-collins-espresso',
    title: 'Red Oak — Fort Collins (Espresso)',
    description: 'Deep espresso-stained red oak for dramatic contrast and modern appeal in Fort Collins.',
    images: portfolioImages('Red Oak - Fort Collins - Espresso', [
      'Red Oak - Fort Collins - Espresso 1.png',
      'Red Oak - Fort Collins - Espresso 4.png',
      'Red Oak - Fort Collins - Espresso 5.png',
      'Red Oak - Fort Collins - Espresso 6.png',
      'Red Oak - Fort Collins - Espresso 7.png',
      'Red Oak - Fort Collins - Espresso 8.png',
      'Red Oak - Fort Collins - Espresso 11.png',
      'Red Oak - Fort Collins - Espresso 12.png',
    ]),
    city: 'Fort Collins',
    citySlug: 'fort-collins',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Espresso',
  },
  {
    id: 'red-oak-thornton-early-american',
    title: 'Red Oak — Thornton (Early American)',
    description: 'Classic Early American stain on red oak for warm, traditional floors (Thornton area project).',
    images: portfolioImages('Red Oak - Thorton - Early American', [
      'Red Oak - Thorton - Early American 1.png',
      'Red Oak - Thorton - Early American 2.png',
      'Red Oak - Thorton - Early American 3.png',
      'Red Oak - Thorton - Early American 4.png',
      'Red Oak - Thorton - Early American 5.png',
    ]),
    city: 'Thornton',
    citySlug: 'thornton',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'Red Oak',
    stainColor: 'Early American',
  },
  {
    id: 'white-oak-denver-clear-coat',
    title: 'White Oak — Denver (clear coat)',
    description: 'White oak with clear finish to keep the grain light and airy in a Denver property.',
    images: portfolioImages('White Oak - Denver - Clear Coat', [
      'White Oak - Denver - Clear Coat 1.png',
      'White Oak - Denver - Clear Coat 2.png',
      'White Oak - Denver - Clear Coat 3.png',
      'White Oak - Denver - Clear Coat 4.png',
      'White Oak - Denver - Clear Coat 5.png',
    ]),
    city: 'Denver',
    citySlug: 'denver',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'White Oak',
    stainColor: 'Clear coat',
  },
  {
    id: 'white-oak-golden-clear-coat',
    title: 'White Oak — Golden (clear coat)',
    description: 'White oak site-finished with clear coat for a soft, contemporary look near the foothills in Golden.',
    images: portfolioImages('White Oak - Golden - Clear Coat', [
      'White Oak - Golden - Clear Coat 1.png',
      'White Oak - Golden - Clear Coat 2.png',
      'White Oak - Golden - Clear Coat 3.png',
      'White Oak - Golden - Clear Coat 4.png',
      'White Oak - Golden - Clear Coat 5.png',
      'White Oak - Golden - Clear Coat 6.png',
      'White Oak - Golden - Clear Coat 7.png',
      'White Oak - Golden - Clear Coat 8.png',
    ]),
    city: 'Golden',
    citySlug: 'golden',
    serviceType: 'Hardwood Installation',
    flooringType: 'Site-Finished Wood',
    material: 'White Oak',
    stainColor: 'Clear coat',
  },
]

/** Unique cities for filter dropdown (name + slug for linking). */
export const portfolioCityOptions: { name: string; slug: string }[] = (() => {
  const seen = new Set<string>()
  return portfolioProjects
    .filter((p) => {
      if (seen.has(p.citySlug)) return false
      seen.add(p.citySlug)
      return true
    })
    .map((p) => ({ name: p.city, slug: p.citySlug }))
    .sort((a, b) => a.name.localeCompare(b.name))
})()

export const portfolioServiceTypes = [
  'Hardwood Refinishing',
  'Hardwood Installation',
  'Water Damage Services',
  'Extend Existing Hardwood',
  'Screen and Coat',
  'Self Leveling',
  'Stairs',
] as const

/** Service name → slug (matches /services/[slug]). Used for portfolio ↔ service page links. */
export const portfolioServiceSlugToName: Record<string, string> = {
  'hardwood-refinishing': 'Hardwood Refinishing',
  'hardwood-installation': 'Hardwood Installation',
  'water-damage-services': 'Water Damage Services',
  'extend-existing-hardwood': 'Extend Existing Hardwood',
  'screen-and-coat': 'Screen and Coat',
  'self-leveling': 'Self Leveling',
  stairs: 'Stairs',
}

/** Unique service options for filter (name + slug for URL). */
export const portfolioServiceOptions: { name: string; slug: string }[] = (
  portfolioServiceTypes as unknown as string[]
).map((name) => ({
  name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
}))
