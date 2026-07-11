'use client'

import { motion } from 'framer-motion'
import { Check, Droplets, Flame } from 'lucide-react'
import type { FinishCustomizer } from '@/types/floorCustomizer'
import { finishesCustomizer } from '@/data/floorCustomizer/finishes'

type Props = {
  selected: FinishCustomizer | null
  onSelect: (f: FinishCustomizer) => void
}

const water = finishesCustomizer.filter((f) => f.base === 'water-based')
const oil = finishesCustomizer.filter((f) => f.base === 'oil-based')

export function Step4Finish({ selected, onSelect }: Props) {
  return (
    <section id="fc-step-4" className="scroll-mt-28 rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${selected ? 'bg-emerald-600 text-white' : 'bg-[var(--fc-highlight)] text-[var(--fc-muted)]'}`}
        >
          {selected ? <Check className="h-4 w-4" aria-hidden /> : '4'}
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--fc-foreground)] sm:text-3xl">
            Step 4 · Select Your Finish
          </h2>
          <p className="mt-1 text-sm text-[var(--fc-muted)] sm:text-base">
            The finish protects your floor and defines its final sheen.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <FinishColumn
          title="Water-Based Polyurethane"
          icon={Droplets}
          description="Clear finish · Faster drying (24–48h) · Low odor · Modern look · UV-resistant"
          bestFor="Contemporary, Scandinavian, light-toned floors"
          options={water}
          selected={selected}
          onSelect={onSelect}
        />
        <FinishColumn
          title="Oil-Based Polyurethane"
          icon={Flame}
          description="Warm amber tone · Richer appearance · Longer drying (3–5 days) · High durability · Classic look"
          bestFor="Traditional, rustic, dark-stained floors"
          options={oil}
          selected={selected}
          onSelect={onSelect}
        />
      </div>

      <div className="mt-10 overflow-x-auto rounded-xl border border-[var(--fc-border)]">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-[var(--fc-highlight)] text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">
            <tr>
              <th className="px-3 py-2"> </th>
              <th className="px-3 py-2">Water-Based</th>
              <th className="px-3 py-2">Oil-Based</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--fc-border)] text-[var(--fc-foreground)]">
            <tr>
              <td className="px-3 py-2 font-medium">Drying time</td>
              <td className="px-3 py-2">24–48 hours</td>
              <td className="px-3 py-2">3–5 days</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-medium">Odor</td>
              <td className="px-3 py-2">Low</td>
              <td className="px-3 py-2">Strong</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-medium">Tone</td>
              <td className="px-3 py-2">Clear / neutral</td>
              <td className="px-3 py-2">Warm amber</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-medium">Durability</td>
              <td className="px-3 py-2">High</td>
              <td className="px-3 py-2">Very high</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-medium">Best for</td>
              <td className="px-3 py-2">Modern looks</td>
              <td className="px-3 py-2">Traditional looks</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

function FinishColumn({
  title,
  icon: Icon,
  description,
  bestFor,
  options,
  selected,
  onSelect,
}: {
  title: string
  icon: typeof Droplets
  description: string
  bestFor: string
  options: FinishCustomizer[]
  selected: FinishCustomizer | null
  onSelect: (f: FinishCustomizer) => void
}) {
  return (
    <div className="rounded-xl border border-[var(--fc-border)] bg-[var(--fc-highlight)]/60 p-5">
      <div className="flex items-center gap-2">
        <Icon className="h-6 w-6 text-[var(--fc-accent)]" aria-hidden />
        <h3 className="text-lg font-bold text-[var(--fc-foreground)]">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-[var(--fc-muted)]">{description}</p>
      <p className="mt-2 text-xs font-semibold text-[var(--fc-foreground)]">
        Best for: <span className="font-normal text-[var(--fc-muted)]">{bestFor}</span>
      </p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">Sheen</p>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={`${title} sheen`}>
        {options.map((f) => {
          const active = selected?.slug === f.slug
          return (
            <motion.button
              key={f.slug}
              type="button"
              role="radio"
              aria-checked={active}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(f)}
              className={`rounded-lg border-2 px-3 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-[var(--fc-accent)] bg-white text-[var(--fc-accent)]'
                  : 'border-[var(--fc-border)] bg-white/80 text-[var(--fc-foreground)] hover:border-[var(--fc-accent-light)]'
              }`}
            >
              {f.sheen === 'semi-gloss' ? 'Semi-Gloss' : f.sheen.charAt(0).toUpperCase() + f.sheen.slice(1)}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
