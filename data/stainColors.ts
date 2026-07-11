export type StainColor = {
  id: string
  name: string
  category: 'light' | 'medium' | 'dark' | 'gray' | 'special'
  thumbnailSrc: string
  fullSrc: string
  popular?: boolean
}

const DURASEAL_RED_OAK_UPLOADS =
  'https://www.duraseal.com/wp-content/uploads/2025/04'

/**
 * Matches DuraSeal Red Oak gallery filenames (Pascal-Case + hyphens), e.g.
 * "Early American" → "Early-American".
 */
export function durasealRedOakFileBase(stainDisplayName: string): string {
  return stainDisplayName
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('-')
}

/** White Oak and Red Oak use DuraSeal gallery assets; other species fall back to White Oak. */
export function stainSwatchSrcForWood(
  color: StainColor,
  galleryWoodId: string,
): { thumbnailSrc: string; fullSrc: string } {
  if (galleryWoodId === 'red-oak') {
    const base = durasealRedOakFileBase(color.name)
    return {
      fullSrc: `${DURASEAL_RED_OAK_UPLOADS}/${base}.png`,
      thumbnailSrc: `${DURASEAL_RED_OAK_UPLOADS}/${base}-thumbnail.png`,
    }
  }
  return { thumbnailSrc: color.thumbnailSrc, fullSrc: color.fullSrc }
}

/** Stain swatch images: White Oak (jpg) and Red Oak (png) from DuraSeal Stain Gallery. */
export const stainColors: StainColor[] = [
  {
    id: 'country-white',
    name: 'Country White',
    category: 'light',
    thumbnailSrc:
      'https://www.duraseal.com/wp-content/uploads/2024/10/country-white-e1734444672999.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/country-white.jpg',
  },
  {
    id: 'neutral',
    name: 'Neutral',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/neutral-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/neutral.jpg',
  },
  {
    id: 'rustic-beige',
    name: 'Rustic Beige',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/rustic-beige-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/rustic-beige.jpg',
  },
  {
    id: 'colonial-maple',
    name: 'Colonial Maple',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/colonial-maple-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/colonial-maple.jpg',
  },
  {
    id: 'golden-oak',
    name: 'Golden Oak',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-oak-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/golden-oak.jpg',
  },
  {
    id: 'golden-pecan',
    name: 'Golden Pecan',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-pecan-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/golden-pecan.jpg',
  },
  {
    id: 'fruitwood',
    name: 'Fruitwood',
    category: 'light',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/fruitwood-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/fruitwood.jpg',
  },
  {
    id: 'gunstock',
    name: 'Gunstock',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/gunstock-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/gunstock.jpg',
    popular: true,
  },
  {
    id: 'early-american',
    name: 'Early American',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/early-american-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/early-american.jpg',
    popular: true,
  },
  {
    id: 'provincial',
    name: 'Provincial',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/provincial-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/provincial.jpg',
    popular: true,
  },
  {
    id: 'golden-brown',
    name: 'Golden Brown',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/golden-brown.jpg',
  },
  {
    id: 'chestnut',
    name: 'Chestnut',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/chestnut-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/chestnut.jpg',
  },
  {
    id: 'english-chestnut',
    name: 'English Chestnut',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/english-chestnut-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/english-chestnut.jpg',
  },
  {
    id: 'antique-brown',
    name: 'Antique Brown',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/antique-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/antique-brown.jpg',
  },
  {
    id: 'medium-brown',
    name: 'Medium Brown',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/medium-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/medium-brown.jpg',
  },
  {
    id: 'nutmeg',
    name: 'Nutmeg',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/nutmeg-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/nutmeg.jpg',
  },
  {
    id: 'spice-brown',
    name: 'Spice Brown',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/spice-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/spice-brown.jpg',
  },
  {
    id: 'cherry',
    name: 'Cherry',
    category: 'medium',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/cherry-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/cherry.jpg',
  },
  {
    id: 'special-walnut',
    name: 'Special Walnut',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/special-walnut-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/special-walnut.jpg',
    popular: true,
  },
  {
    id: 'dark-walnut',
    name: 'Dark Walnut',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/dark-walnut-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/dark-walnut.jpg',
    popular: true,
  },
  {
    id: 'coffee-brown',
    name: 'Coffee Brown',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/coffee-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/coffee-brown.jpg',
  },
  {
    id: 'heritage-brown',
    name: 'Heritage Brown',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/heritage-brown-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/heritage-brown.jpg',
  },
  {
    id: 'aged-barrel',
    name: 'Aged Barrel',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/aged-barrel-300x292-3.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/aged-barrel-1.jpg',
  },
  {
    id: 'jacobean',
    name: 'Jacobean',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/jacobean-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/jacobean.jpg',
  },
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/espresso-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/espresso.jpg',
  },
  {
    id: 'ebony',
    name: 'Ebony',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/ebony-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/ebony.jpg',
  },
  {
    id: 'true-black',
    name: 'True Black',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/true-black-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/true-black.jpg',
  },
  {
    id: 'red-mahogany',
    name: 'Red Mahogany',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/red-mahogany-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/red-mahogany.jpg',
  },
  {
    id: 'royal-mahogany',
    name: 'Royal Mahogany',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/royal-mahogany-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/royal-mahogany.jpg',
  },
  {
    id: 'rosewood',
    name: 'Rosewood',
    category: 'dark',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/rosewood-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/rosewood.jpg',
  },
  {
    id: 'sedona-red',
    name: 'Sedona Red',
    category: 'special',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/sedona-red-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/sedona-red.jpg',
  },
  {
    id: 'classic-gray',
    name: 'Classic Gray',
    category: 'gray',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/classic-gray-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/classic-gray.jpg',
    popular: true,
  },
  {
    id: 'warm-gray',
    name: 'Warm Gray',
    category: 'gray',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/warm-gray-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/warm-gray.jpg',
  },
  {
    id: 'dark-gray',
    name: 'Dark Gray',
    category: 'gray',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/dark-gray-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/dark-gray.jpg',
  },
  {
    id: 'silvered-gray',
    name: 'Silvered Gray',
    category: 'gray',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/silvered-gray-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/silvered-gray.jpg',
  },
  {
    id: 'weathered-oak',
    name: 'Weathered Oak',
    category: 'gray',
    thumbnailSrc: 'https://www.duraseal.com/wp-content/uploads/2024/12/weathered-oak-300x292-1.jpg',
    fullSrc: 'https://www.duraseal.com/wp-content/uploads/2024/10/weathered-oak.jpg',
  },
]
