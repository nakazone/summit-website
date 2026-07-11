import type { WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { woodSpecies } from '@/data/woodSpecies'

function grainFromPattern(p: string): WoodSpeciesCustomizer['grain'] {
  if (p === 'subtle') return 'fine'
  if (p === 'pronounced') return 'coarse'
  return 'moderate'
}

export const speciesCustomizer: WoodSpeciesCustomizer[] = woodSpecies.map((s) => {
  let tag: string | undefined
  if (s.id === 'brazilian-cherry') tag = 'Hardest Available'
  else if (s.popularChoice) tag = 'Popular Choice'

  return {
    id: s.id,
    name: s.name,
    janka: s.jankaHardness,
    stability: s.stability,
    grain: grainFromPattern(s.grainPattern),
    naturalColor: s.naturalColor,
    bestFor: s.bestFor,
    description: s.description,
    image: s.imageSrc,
    popular: s.popularChoice,
    tag,
  }
})

export function speciesById(id: string): WoodSpeciesCustomizer | undefined {
  const normalized = id === 'walnut' ? 'black-walnut' : id
  return speciesCustomizer.find((s) => s.id === normalized)
}
