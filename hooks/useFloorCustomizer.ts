'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import type { AddOnId, FinishCustomizer, GradeCustomizer, StainCustomizer, WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { buildFloorCustomizerQuery, parseFloorCustomizerParams, resolveSelectionFromUrl } from '@/lib/floorCustomizerUrl'

export function useFloorCustomizer() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const initial = useMemo(() => {
    const raw = new URLSearchParams(searchParams.toString())
    return resolveSelectionFromUrl(parseFloorCustomizerParams(raw))
  }, [searchParams])

  const [species, setSpecies] = useState<WoodSpeciesCustomizer | null>(initial.species)
  const [grade, setGrade] = useState<GradeCustomizer | null>(initial.grade)
  const [stain, setStain] = useState<StainCustomizer | null>(initial.stain)
  const [finish, setFinish] = useState<FinishCustomizer | null>(initial.finish)
  const [addOnIds, setAddOnIds] = useState<AddOnId[]>(initial.addOnIds)

  useEffect(() => {
    const raw = new URLSearchParams(searchParams.toString())
    const next = resolveSelectionFromUrl(parseFloorCustomizerParams(raw))
    setSpecies(next.species)
    setGrade(next.grade)
    setStain(next.stain)
    setFinish(next.finish)
    setAddOnIds(next.addOnIds)
  }, [searchParams])

  useEffect(() => {
    const qs = buildFloorCustomizerQuery({ species, grade, stain, finish, addOnIds })
    if (typeof window === 'undefined') return
    window.history.replaceState(null, '', `${pathname}${qs}`)
  }, [species, grade, stain, finish, addOnIds, pathname])

  const applyAll = useCallback(
    (
      s: WoodSpeciesCustomizer,
      g: GradeCustomizer,
      st: StainCustomizer,
      f: FinishCustomizer,
      nextAddOns: AddOnId[] = [],
    ) => {
      setSpecies(s)
      setGrade(g)
      setStain(st)
      setFinish(f)
      setAddOnIds(nextAddOns)
    },
    [],
  )

  const coreCompleteCount = [species, grade, stain, finish].filter(Boolean).length
  /** Steps 1–4 required to request a quote; step 5 add-on is optional */
  const isQuoteReady = coreCompleteCount === 4
  const hasHighTrafficAddOn = addOnIds.includes('high-traffic-coat')

  return {
    species,
    grade,
    stain,
    finish,
    addOnIds,
    setSpecies,
    setGrade,
    setStain,
    setFinish,
    setAddOnIds,
    applyAll,
    coreCompleteCount,
    isQuoteReady,
    hasHighTrafficAddOn,
  }
}
