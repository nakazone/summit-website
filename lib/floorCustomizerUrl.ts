import type { AddOnId, FinishCustomizer, GradeCustomizer, StainCustomizer, WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { gradeByUrlSlug } from '@/data/floorCustomizer/grades'
import { speciesById } from '@/data/floorCustomizer/species'
import { stainById } from '@/data/floorCustomizer/stains'
import { finishBySlug } from '@/data/floorCustomizer/finishes'

export type FloorCustomizerUrlState = {
  speciesId: string | null
  gradeSlug: string | null
  stainId: string | null
  finishSlug: string | null
  addon: string | null
}

const HIGH_TRAFFIC_ADDON: AddOnId = 'high-traffic-coat'

export function parseFloorCustomizerParams(searchParams: URLSearchParams): FloorCustomizerUrlState {
  return {
    speciesId: searchParams.get('wood')?.trim() || null,
    gradeSlug: searchParams.get('grade')?.trim() || null,
    stainId: searchParams.get('stain')?.trim() || null,
    finishSlug: searchParams.get('finish')?.trim() || null,
    addon: searchParams.get('addon')?.trim() || null,
  }
}

export function parseAddOnIdsFromParams(addon: string | null): AddOnId[] {
  if (addon === HIGH_TRAFFIC_ADDON) return [HIGH_TRAFFIC_ADDON]
  return []
}

export function resolveSelectionFromUrl(params: FloorCustomizerUrlState): {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
} {
  const species = params.speciesId ? speciesById(params.speciesId) ?? null : null
  const grade = params.gradeSlug ? gradeByUrlSlug(params.gradeSlug) ?? null : null
  const stain = params.stainId ? stainById(params.stainId) ?? null : null
  const finish = params.finishSlug ? finishBySlug(params.finishSlug) ?? null : null
  const addOnIds = parseAddOnIdsFromParams(params.addon)
  return { species, grade, stain, finish, addOnIds }
}

export function buildFloorCustomizerQuery(input: {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
}): string {
  const q = new URLSearchParams()
  if (input.species) q.set('wood', input.species.id)
  if (input.grade) q.set('grade', input.grade.urlSlug)
  if (input.stain) q.set('stain', input.stain.id)
  if (input.finish) q.set('finish', input.finish.slug)
  if (input.addOnIds.includes(HIGH_TRAFFIC_ADDON)) q.set('addon', HIGH_TRAFFIC_ADDON)
  const s = q.toString()
  return s ? `?${s}` : ''
}

function qv(sp: Record<string, string | string[] | undefined>, key: string): string | undefined {
  const v = sp[key]
  return typeof v === 'string' && v.trim() ? v.trim() : undefined
}

/** Same human-readable prefill as URL params, built from in-memory selections (e.g. quote modal). */
export function buildFloorCustomizerPrefillFromSelection(input: {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
}): string | undefined {
  const sp: Record<string, string | string[] | undefined> = {}
  if (input.species) sp.wood = input.species.id
  if (input.grade) sp.grade = input.grade.urlSlug
  if (input.stain) sp.stain = input.stain.id
  if (input.finish) sp.finish = input.finish.slug
  if (input.addOnIds.includes(HIGH_TRAFFIC_ADDON)) sp.addon = HIGH_TRAFFIC_ADDON
  return buildFloorCustomizerPrefill(sp)
}

/** Human-readable note for /free-estimate when arriving from the customizer. */
export function buildFloorCustomizerPrefill(
  searchParams: Record<string, string | string[] | undefined>,
): string | undefined {
  const wood = qv(searchParams, 'wood')
  const grade = qv(searchParams, 'grade')
  const stain = qv(searchParams, 'stain')
  const finish = qv(searchParams, 'finish')
  const addon = qv(searchParams, 'addon')
  if (!wood && !grade && !stain && !finish && !addon) return undefined

  const q = new URLSearchParams()
  if (wood) q.set('wood', wood)
  if (grade) q.set('grade', grade)
  if (stain) q.set('stain', stain)
  if (finish) q.set('finish', finish)
  if (addon) q.set('addon', addon)
  const r = resolveSelectionFromUrl(parseFloorCustomizerParams(q))

  const lines = ['Floor Customizer (pre-filled):']
  if (r.species) lines.push(`Wood species: ${r.species.name}`)
  else if (wood) lines.push(`Wood species: ${wood}`)
  if (r.grade) lines.push(`Grade: ${r.grade.name}`)
  else if (grade) lines.push(`Grade: ${grade}`)
  if (r.stain) lines.push(`Stain: ${r.stain.name}`)
  else if (stain) lines.push(`Stain: ${stain}`)
  if (r.finish) lines.push(`Finish: ${r.finish.label}`)
  else if (finish) lines.push(`Finish: ${finish}`)
  if (r.addOnIds.includes(HIGH_TRAFFIC_ADDON)) lines.push('Add-on: High Traffic Coat')
  return lines.join('\n')
}
