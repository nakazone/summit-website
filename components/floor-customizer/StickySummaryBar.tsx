'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trees, LayoutGrid, Palette, Droplets, Shield, ChevronRight } from 'lucide-react'
import type { AddOnId, FinishCustomizer, GradeCustomizer, StainCustomizer, WoodSpeciesCustomizer } from '@/types/floorCustomizer'

type Props = {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
  isComplete: boolean
  onRequestQuote: () => void
  onIncompleteClick: () => void
}

function Pill({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Trees
  label: string
  value: string | null
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-[var(--fc-border)] bg-white px-2 py-1 sm:gap-2 sm:px-3 sm:py-1.5">
      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--fc-accent)] sm:h-4 sm:w-4" aria-hidden />
      <div className="min-w-0 text-left">
        <p className="hidden text-[10px] uppercase tracking-wide text-[var(--fc-muted)] sm:block">{label}</p>
        <p className="truncate text-xs font-semibold text-[var(--fc-foreground)] sm:text-sm">{value ?? '—'}</p>
      </div>
    </div>
  )
}

export function StickySummaryBar({
  species,
  grade,
  stain,
  finish,
  addOnIds,
  isComplete,
  onRequestQuote,
  onIncompleteClick,
}: Props) {
  const [visible, setVisible] = useState(false)
  const hasTraffic = addOnIds.includes('high-traffic-coat')

  useEffect(() => {
    const el = document.getElementById('fc-hero-sentinel')
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(!e.isIntersecting)
      },
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed left-0 right-0 top-20 z-40 border-b border-[var(--fc-border)] bg-white/95 shadow-sm backdrop-blur-md md:top-24"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
            <div className="flex flex-1 flex-wrap items-center gap-1.5 sm:gap-2">
              <Pill icon={Trees} label="Wood" value={species?.name ?? null} />
              <Pill icon={LayoutGrid} label="Grade" value={grade?.name ?? null} />
              <Pill icon={Palette} label="Stain" value={stain?.name ?? null} />
              <Pill icon={Droplets} label="Finish" value={finish?.label ?? null} />
              <div className="hidden min-w-0 items-center gap-1.5 rounded-md border border-[var(--fc-border)] bg-white px-2 py-1 sm:flex sm:gap-2 sm:px-3 sm:py-1.5">
                <Shield className="h-3.5 w-3.5 shrink-0 text-[var(--fc-accent)] sm:h-4 sm:w-4" aria-hidden />
                <div className="min-w-0 text-left">
                  <p className="hidden text-[10px] uppercase tracking-wide text-[var(--fc-muted)] sm:block">Add-on</p>
                  <p className="truncate text-xs font-semibold text-[var(--fc-foreground)] sm:text-sm">
                    {hasTraffic ? 'High Traffic' : '—'}
                  </p>
                </div>
              </div>
            </div>
            {isComplete ? (
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--fc-accent)] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#75624a] sm:px-4 sm:text-sm"
              >
                Get Free Estimate
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                onClick={onIncompleteClick}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--fc-border)] bg-[var(--fc-highlight)] px-3 py-2 text-xs font-semibold text-[var(--fc-muted)] sm:px-4 sm:text-sm"
              >
                Get Free Estimate
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
