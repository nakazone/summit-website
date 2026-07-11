import type { GradeCustomizer } from '@/types/floorCustomizer'
import { woodGrades } from '@/data/woodGrades'

const URL_SLUG: Record<string, string> = {
  'select-better': 'select-better',
  'euro-character': 'euro-character',
  'number-1-common': '1-common',
  'number-2-common': '2-common',
}

export const gradesCustomizer: GradeCustomizer[] = woodGrades.map((g) => ({
  id: g.id,
  urlSlug: URL_SLUG[g.id] ?? g.id,
  name: g.name,
  subtitle: g.tagline,
  description: g.description,
  features: g.characteristics,
  priceLevel: g.priceIndicator,
  image: g.imageSrc,
  popular: g.id === 'number-1-common',
}))

export function gradeByUrlSlug(slug: string): GradeCustomizer | undefined {
  return gradesCustomizer.find((g) => g.urlSlug === slug || g.id === slug)
}
