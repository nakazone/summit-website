import type { StainCategory, StainCustomizer } from '@/types/floorCustomizer'

/** DuraSeal swatches + approximate hex for overlay / fallback. */
export const stainsCustomizer: StainCustomizer[] = [
  { id: 'country-white', name: 'Country White', category: 'light', popular: true, approximateHex: '#E8E0D4', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/country-white-e1734444672999.jpg' },
  { id: 'neutral', name: 'Neutral', category: 'light', approximateHex: '#D9D0C4', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/neutral-300x292-1.jpg' },
  { id: 'rustic-beige', name: 'Rustic Beige', category: 'light', approximateHex: '#C9B8A4', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/rustic-beige-300x292-1.jpg' },
  { id: 'colonial-maple', name: 'Colonial Maple', category: 'light', approximateHex: '#D4B896', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/colonial-maple-300x292-1.jpg' },
  { id: 'golden-oak', name: 'Golden Oak', category: 'light', popular: true, approximateHex: '#C4A574', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-oak-300x292-1.jpg' },
  { id: 'golden-pecan', name: 'Golden Pecan', category: 'medium', approximateHex: '#B8926A', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-pecan-300x292-1.jpg' },
  { id: 'fruitwood', name: 'Fruitwood', category: 'medium', approximateHex: '#A67C52', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/fruitwood-300x292-1.jpg' },
  { id: 'gunstock', name: 'Gunstock', category: 'medium', popular: true, approximateHex: '#6B4424', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/gunstock-300x292-1.jpg' },
  { id: 'early-american', name: 'Early American', category: 'medium', popular: true, approximateHex: '#5C3D28', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/early-american-300x292-1.jpg' },
  { id: 'provincial', name: 'Provincial', category: 'medium', popular: true, approximateHex: '#6A4630', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/provincial-300x292-1.jpg' },
  { id: 'golden-brown', name: 'Golden Brown', category: 'medium', approximateHex: '#7A5238', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/golden-brown-300x292-1.jpg' },
  { id: 'chestnut', name: 'Chestnut', category: 'medium', approximateHex: '#5C3A28', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/chestnut-300x292-1.jpg' },
  { id: 'english-chestnut', name: 'English Chestnut', category: 'medium', approximateHex: '#6E4330', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/english-chestnut-300x292-1.jpg' },
  { id: 'antique-brown', name: 'Antique Brown', category: 'dark', approximateHex: '#4A3224', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/antique-brown-300x292-1.jpg' },
  { id: 'medium-brown', name: 'Medium Brown', category: 'medium', approximateHex: '#5C4030', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/medium-brown-300x292-1.jpg' },
  { id: 'nutmeg', name: 'Nutmeg', category: 'medium', approximateHex: '#5A3826', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/nutmeg-300x292-1.jpg' },
  { id: 'spice-brown', name: 'Spice Brown', category: 'medium', approximateHex: '#5E3A26', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/spice-brown-300x292-1.jpg' },
  { id: 'cherry', name: 'Cherry', category: 'special', approximateHex: '#7A3828', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/cherry-300x292-1.jpg' },
  { id: 'special-walnut', name: 'Special Walnut', category: 'special', approximateHex: '#4A3428', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/special-walnut-300x292-1.jpg' },
  { id: 'dark-walnut', name: 'Dark Walnut', category: 'dark', approximateHex: '#3A2618', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/dark-walnut-300x292-1.jpg' },
  { id: 'coffee-brown', name: 'Coffee Brown', category: 'dark', approximateHex: '#3A2418', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/coffee-brown-300x292-1.jpg' },
  { id: 'heritage-brown', name: 'Heritage Brown', category: 'dark', approximateHex: '#3E2A1C', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/heritage-brown-300x292-1.jpg' },
  { id: 'aged-barrel', name: 'Aged Barrel', category: 'dark', approximateHex: '#4A3020', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/aged-barrel-300x292-3.jpg' },
  { id: 'jacobean', name: 'Jacobean', category: 'dark', popular: true, approximateHex: '#2A1810', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/jacobean-300x292-1.jpg' },
  { id: 'espresso', name: 'Espresso', category: 'dark', approximateHex: '#241610', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/espresso-300x292-1.jpg' },
  { id: 'ebony', name: 'Ebony', category: 'dark', approximateHex: '#1A1410', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/ebony-300x292-1.jpg' },
  { id: 'true-black', name: 'True Black', category: 'dark', approximateHex: '#101010', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/true-black-300x292-1.jpg' },
  { id: 'red-mahogany', name: 'Red Mahogany', category: 'special', approximateHex: '#5A1818', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/red-mahogany-300x292-1.jpg' },
  { id: 'royal-mahogany', name: 'Royal Mahogany', category: 'special', approximateHex: '#4A1420', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/royal-mahogany-300x292-1.jpg' },
  { id: 'rosewood', name: 'Rosewood', category: 'special', approximateHex: '#4A1C28', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/rosewood-300x292-1.jpg' },
  { id: 'sedona-red', name: 'Sedona Red', category: 'special', approximateHex: '#6A2020', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/sedona-red-300x292-1.jpg' },
  { id: 'classic-gray', name: 'Classic Gray', category: 'gray', popular: true, approximateHex: '#9A968E', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/10/classic-gray-300x292-1.jpg' },
  { id: 'warm-gray', name: 'Warm Gray', category: 'gray', approximateHex: '#8C8478', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/warm-gray-300x292-1.jpg' },
  { id: 'dark-gray', name: 'Dark Gray', category: 'gray', approximateHex: '#4A4844', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/dark-gray-300x292-1.jpg' },
  { id: 'silvered-gray', name: 'Silvered Gray', category: 'gray', approximateHex: '#7A7A76', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/silvered-gray-300x292-1.jpg' },
  { id: 'weathered-oak', name: 'Weathered Oak', category: 'gray', popular: true, approximateHex: '#8A806E', imageUrl: 'https://www.duraseal.com/wp-content/uploads/2024/12/weathered-oak-300x292-1.jpg' },
]

export const POPULAR_STAIN_IDS = [
  'country-white',
  'golden-oak',
  'provincial',
  'jacobean',
  'classic-gray',
  'weathered-oak',
  'gunstock',
  'early-american',
] as const

export const REFERENCE_WOOD_TABS = ['White Oak', 'Red Oak', 'American Cherry', 'Hickory', 'Maple'] as const

export function stainById(id: string): StainCustomizer | undefined {
  return stainsCustomizer.find((s) => s.id === id)
}
