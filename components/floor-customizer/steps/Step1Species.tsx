'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { speciesCustomizer } from '@/data/floorCustomizer/species'

type Props = {
  selected: WoodSpeciesCustomizer | null
  onSelect: (s: WoodSpeciesCustomizer) => void
}

function jankaBar(janka: number) {
  const pct = Math.min(100, Math.round((janka / 2500) * 100))
  return pct
}

export function Step1Species({ selected, onSelect }: Props) {
  return (
    <section id="fc-step-1" className="scroll-mt-28 rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${selected ? 'bg-emerald-600 text-white' : 'bg-[var(--fc-highlight)] text-[var(--fc-muted)]'}`}
        >
          {selected ? <Check className="h-4 w-4" aria-hidden /> : '1'}
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--fc-foreground)] sm:text-3xl">
            Step 1 · Choose Your Wood Species
          </h2>
          <p className="mt-1 text-sm text-[var(--fc-muted)] sm:text-base">
            Each species has unique hardness, grain, and natural color. Click to explore.
          </p>
        </div>
      </div>

      <div
        className="mt-8 grid gap-4 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Wood species"
      >
        {speciesCustomizer.map((s, i) => {
          const active = selected?.id === s.id
          return (
            <motion.button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={active}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.04 }}
              onClick={() => onSelect(s)}
              className={`group relative overflow-hidden rounded-xl border-2 text-left transition ${
                active
                  ? 'border-[var(--fc-accent)] shadow-md ring-2 ring-[var(--fc-accent-light)]/40'
                  : 'border-[var(--fc-border)] hover:border-[var(--fc-accent-light)]'
              }`}
            >
              <div className="relative aspect-[3/2] w-full bg-[var(--fc-highlight)]">
                <Image src={s.image} alt="" fill className="object-cover" sizes="(max-width:640px) 100vw,50vw" />
                {(s.popular || s.tag) && (
                  <span className="absolute left-2 top-2 rounded-sm border border-[#C4A882] bg-[#F5F0E8] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#8B7355]">
                    {s.tag ?? 'Popular Choice'}
                  </span>
                )}
                {active && (
                  <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--fc-accent)] text-white shadow">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-[var(--fc-foreground)]">{s.name}</h3>
                <p className="text-xs text-[var(--fc-muted)]">Janka: {s.janka.toLocaleString()} lbf</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--fc-highlight)]">
                  <motion.div
                    layout
                    className="h-full rounded-full bg-[var(--fc-accent)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${jankaBar(s.janka)}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  />
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {selected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 rounded-xl border border-[var(--fc-border)] bg-[var(--fc-highlight)] p-5 text-sm leading-relaxed text-[var(--fc-foreground)]"
        >
          <p>{selected.description}</p>
          <dl className="mt-4 grid gap-2 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase text-[var(--fc-muted)]">Hardness</dt>
              <dd className="font-medium">{selected.janka} lbf</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-[var(--fc-muted)]">Stability</dt>
              <dd className="capitalize font-medium">{selected.stability}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-[var(--fc-muted)]">Grain</dt>
              <dd className="capitalize font-medium">{selected.grain}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm">
            <span className="font-semibold text-[var(--fc-foreground)]">Natural color:</span> {selected.naturalColor}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selected.bestFor.map((t) => (
              <span key={t} className="rounded-full border border-[var(--fc-border)] bg-white px-2 py-1 text-xs">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--fc-muted)]">
            Final appearance may vary based on grade, stain, and lighting.
          </p>
        </motion.div>
      )}
    </section>
  )
}
