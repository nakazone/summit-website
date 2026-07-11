export type WoodSpeciesCustomizer = {
  id: string
  name: string
  janka: number
  stability: 'low' | 'medium' | 'high'
  grain: 'fine' | 'moderate' | 'coarse'
  naturalColor: string
  bestFor: string[]
  description: string
  image: string
  popular?: boolean
  tag?: string
}

export type GradeCustomizer = {
  id: string
  urlSlug: string
  name: string
  subtitle: string
  description: string
  features: string[]
  priceLevel: 1 | 2 | 3
  image: string
  popular?: boolean
}

export type StainCategory = 'light' | 'medium' | 'dark' | 'gray' | 'special'

export type StainCustomizer = {
  id: string
  name: string
  category: StainCategory
  imageUrl: string
  popular?: boolean
  /** Approximate overlay when swatch image fails */
  approximateHex: string
}

export type FinishBase = 'water-based' | 'oil-based'
export type Sheen = 'matte' | 'satin' | 'semi-gloss' | 'gloss'

export type FinishCustomizer = {
  slug: string
  base: FinishBase
  sheen: Sheen
  label: string
}

export type AddOnId = 'high-traffic-coat'

export type FloorSelection = {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
}

export type InspirationCombo = {
  id: string
  title: string
  image: string
  speciesId: string
  gradeUrlSlug: string
  stainId: string
  finishSlug: string
  blurb: string
  /** Optional add-ons applied with this look */
  addOnIds?: AddOnId[]
}
