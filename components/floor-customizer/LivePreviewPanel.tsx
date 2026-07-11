'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Trees, LayoutGrid, Palette, Droplets, Shield, Check } from 'lucide-react'
import type { AddOnId, FinishCustomizer, GradeCustomizer, StainCustomizer, WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

type Props = {
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
  completeCount: number
  isComplete: boolean
  onRequestQuote: () => void
  onSaveLink: () => void
  saveFeedback: 'idle' | 'copied'
}

function Row({
  icon: Icon,
  label,
  value,
  stepHref,
}: {
  icon: typeof Trees
  label: string
  value: string | null
  stepHref: string
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-[var(--fc-border)] py-3 text-sm">
      <div className="flex items-start gap-2">
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--fc-muted)]">{label}</p>
          <p className="font-semibold text-[var(--fc-foreground)]">{value ?? '—'}</p>
        </div>
      </div>
      <a href={stepHref} className="shrink-0 text-xs font-semibold text-[var(--fc-accent)] hover:underline">
        change
      </a>
    </div>
  )
}

export function LivePreviewPanel({
  species,
  grade,
  stain,
  finish,
  addOnIds,
  completeCount,
  isComplete,
  onRequestQuote,
  onSaveLink,
  saveFeedback,
}: Props) {
  const hasTraffic = addOnIds.includes('high-traffic-coat')

  return (
    <div className="rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm lg:sticky lg:top-28">
      <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--fc-foreground)]">
        Your Floor Preview
      </h2>

      <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--fc-highlight)]">
        <AnimatePresence mode="wait">
          {species ? (
            <motion.div
              key={species.id + (stain?.id ?? '')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative h-full w-full"
            >
              <Image src={species.image} alt="" fill className="object-cover" sizes="(max-width:1024px) 100vw, 400px" />
              {stain && (
                <div
                  className="absolute inset-0 mix-blend-multiply"
                  style={{ backgroundColor: stain.approximateHex, opacity: 0.45 }}
                  aria-hidden
                />
              )}
            </motion.div>
          ) : (
            <div className="flex h-full items-center justify-center bg-[var(--fc-highlight)] text-sm text-[var(--fc-muted)]">
              Select a wood species to preview
            </div>
          )}
        </AnimatePresence>
        <p className="absolute bottom-0 left-0 right-0 bg-black/45 px-3 py-2 text-[10px] text-white/90">
          Preview — color may vary in real conditions
        </p>
      </div>

      <div className="mt-4">
        <Row icon={Trees} label="Wood species" value={species?.name ?? null} stepHref="#fc-step-1" />
        <Row icon={LayoutGrid} label="Grade" value={grade?.name ?? null} stepHref="#fc-step-2" />
        <Row icon={Palette} label="Stain color" value={stain?.name ?? null} stepHref="#fc-step-3" />
        <Row icon={Droplets} label="Finish" value={finish?.label ?? null} stepHref="#fc-step-4" />
        <div className="flex items-start justify-between gap-3 border-b border-[var(--fc-border)] py-3 text-sm">
          <div className="flex items-start gap-2">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--fc-muted)]">Add-on</p>
              <p className="font-semibold text-[var(--fc-accent)]">
                {hasTraffic ? (
                  <span className="inline-flex items-center gap-1">
                    High Traffic Coat
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                ) : (
                  '—'
                )}
              </p>
            </div>
          </div>
          <a href="#fc-step-5" className="shrink-0 text-xs font-semibold text-[var(--fc-accent)] hover:underline">
            change
          </a>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-1 flex justify-between text-xs font-medium text-[var(--fc-muted)]">
          <span>Progress</span>
          <span>
            {completeCount} of 4 selections made
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--fc-highlight)]">
          <div
            className="h-full rounded-full bg-[var(--fc-accent)] transition-all duration-300"
            style={{ width: `${(completeCount / 4) * 100}%` }}
          />
        </div>
        <p className="mt-1 text-[11px] text-[var(--fc-muted)]">Add-on is optional</p>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        {isComplete ? (
          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--fc-accent)] px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:bg-[#75624a]"
          >
            Get My Free Estimate
            <Check className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg border border-[var(--fc-border)] bg-[var(--fc-highlight)] px-4 py-3 text-sm font-semibold text-[var(--fc-muted)]"
          >
            Get My Free Estimate
          </button>
        )}
        <button
          type="button"
          onClick={onSaveLink}
          className="inline-flex w-full items-center justify-center rounded-lg border border-[var(--fc-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--fc-foreground)] transition hover:bg-[var(--fc-highlight)]"
        >
          {saveFeedback === 'copied' ? 'Link copied ✓' : 'Save My Selections'}
        </button>
        <a
          href={SITE_PHONE_TEL}
          className="text-center text-sm font-semibold text-[var(--fc-accent)] hover:underline"
        >
          Talk to an Expert
        </a>
      </div>
    </div>
  )
}
