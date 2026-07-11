'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { StainCategory, StainCustomizer } from '@/types/floorCustomizer'
import { POPULAR_STAIN_IDS, REFERENCE_WOOD_TABS, stainsCustomizer } from '@/data/floorCustomizer/stains'

type Props = {
  selected: StainCustomizer | null
  onSelect: (s: StainCustomizer) => void
}

const CATS: Array<'all' | StainCategory> = ['all', 'light', 'medium', 'dark', 'gray', 'special']

export function Step3Stain({ selected, onSelect }: Props) {
  const [category, setCategory] = useState<'all' | StainCategory>('all')
  const [refTab, setRefTab] = useState<string>('White Oak')

  const popular = useMemo(
    () => stainsCustomizer.filter((s) => (POPULAR_STAIN_IDS as readonly string[]).includes(s.id)),
    [],
  )

  const filtered = useMemo(() => {
    if (category === 'all') return stainsCustomizer
    return stainsCustomizer.filter((s) => s.category === category)
  }, [category])

  return (
    <section id="fc-step-3" className="scroll-mt-28 rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${selected ? 'bg-emerald-600 text-white' : 'bg-[var(--fc-highlight)] text-[var(--fc-muted)]'}`}
        >
          {selected ? <Check className="h-4 w-4" aria-hidden /> : '3'}
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--fc-foreground)] sm:text-3xl">
            Step 3 · Pick Your Stain Color
          </h2>
          <p className="mt-1 text-sm text-[var(--fc-muted)] sm:text-base">
            Preview reference swatches by wood species. Final color depends on your actual boards, grain, and lighting.
          </p>
          <p className="mt-1 text-xs text-[var(--fc-muted)]">
            Stain colors by DuraSeal® — a Sherwin-Williams brand.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">Reference species</p>
        <div className="mt-2 flex flex-wrap gap-2" role="tablist" aria-label="Reference wood for swatch context">
          {REFERENCE_WOOD_TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={refTab === t}
              onClick={() => setRefTab(t)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                refTab === t
                  ? 'bg-[var(--fc-accent)] text-white'
                  : 'border border-[var(--fc-border)] bg-white text-[var(--fc-foreground)] hover:bg-[var(--fc-highlight)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">Color category</p>
        <div className="mt-2 flex flex-wrap gap-2" role="tablist" aria-label="Stain category filter">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition sm:text-sm ${
                category === c
                  ? 'bg-[var(--fc-foreground)] text-white'
                  : 'border border-[var(--fc-border)] bg-white text-[var(--fc-foreground)] hover:bg-[var(--fc-highlight)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[var(--fc-border)] bg-[var(--fc-highlight)] p-4 sm:p-5">
        <h3 className="text-sm font-bold text-[var(--fc-foreground)]">Popular picks</h3>
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {popular.map((s) => {
            const active = selected?.id === s.id
            return (
              <button
                key={s.id}
                type="button"
                title={s.name}
                onClick={() => onSelect(s)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-24 sm:w-24 ${
                  active ? 'border-[var(--fc-accent)] ring-2 ring-[var(--fc-accent-light)]/50' : 'border-transparent'
                }`}
              >
                <StainSwatch stain={s} />
                {active && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <Check className="h-6 w-6 text-white drop-shadow" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div
        className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        role="radiogroup"
        aria-label="Stain colors"
      >
        {filtered.map((s, i) => {
          const active = selected?.id === s.id
          return (
            <motion.button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={active}
              title={`${s.name} · ${s.category}`}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 12) * 0.02 }}
              whileHover={{ scale: 1.04 }}
              onClick={() => onSelect(s)}
              className={`group relative aspect-square w-full overflow-hidden rounded-lg border-2 text-left ${
                active
                  ? 'border-[var(--fc-accent)] shadow-md ring-2 ring-[var(--fc-accent-light)]/40'
                  : 'border-[var(--fc-border)] hover:border-[var(--fc-accent-light)]'
              }`}
            >
              <StainSwatch stain={s} />
              {active && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <Check className="h-7 w-7 text-white drop-shadow-md" />
                </span>
              )}
              <span className="absolute bottom-0 left-0 right-0 bg-black/55 px-1 py-1 text-center text-[10px] font-medium leading-tight text-white">
                {s.name}
              </span>
            </motion.button>
          )
        })}
      </div>

      <p className="mt-4 text-center text-xs text-[var(--fc-muted)]">
        Showing swatches in context of <strong>{refTab}</strong> — same stain can look different on your species.
      </p>
    </section>
  )
}

function StainSwatch({ stain }: { stain: StainCustomizer }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="h-full w-full" style={{ backgroundColor: stain.approximateHex }} aria-hidden />
    )
  }
  return (
    <Image
      src={stain.imageUrl}
      alt={stain.name}
      fill
      className="object-cover"
      sizes="120px"
      onError={() => setFailed(true)}
    />
  )
}
