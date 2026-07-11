import type { FinishCustomizer } from '@/types/floorCustomizer'

export const finishesCustomizer: FinishCustomizer[] = [
  { slug: 'water-based-matte', base: 'water-based', sheen: 'matte', label: 'Water-Based · Matte' },
  { slug: 'water-based-satin', base: 'water-based', sheen: 'satin', label: 'Water-Based · Satin' },
  { slug: 'water-based-semi-gloss', base: 'water-based', sheen: 'semi-gloss', label: 'Water-Based · Semi-Gloss' },
  { slug: 'oil-based-satin', base: 'oil-based', sheen: 'satin', label: 'Oil-Based · Satin' },
  { slug: 'oil-based-semi-gloss', base: 'oil-based', sheen: 'semi-gloss', label: 'Oil-Based · Semi-Gloss' },
  { slug: 'oil-based-gloss', base: 'oil-based', sheen: 'gloss', label: 'Oil-Based · Gloss' },
]

export function finishBySlug(slug: string): FinishCustomizer | undefined {
  return finishesCustomizer.find((f) => f.slug === slug)
}
