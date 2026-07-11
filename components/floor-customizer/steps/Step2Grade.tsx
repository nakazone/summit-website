'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { GradeCustomizer } from '@/types/floorCustomizer'
import { gradesCustomizer } from '@/data/floorCustomizer/grades'

type Props = {
  selected: GradeCustomizer | null
  onSelect: (g: GradeCustomizer) => void
}

function priceDots(n: 1 | 2 | 3) {
  return '$'.repeat(n)
}

export function Step2Grade({ selected, onSelect }: Props) {
  return (
    <section id="fc-step-2" className="scroll-mt-28 rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${selected ? 'bg-emerald-600 text-white' : 'bg-[var(--fc-highlight)] text-[var(--fc-muted)]'}`}
        >
          {selected ? <Check className="h-4 w-4" aria-hidden /> : '2'}
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--fc-foreground)] sm:text-3xl">
            Step 2 · Select Your Grade
          </h2>
          <p className="mt-1 text-sm text-[var(--fc-muted)] sm:text-base">
            Grade describes visual character — not quality. The right grade depends on your style.
          </p>
          <p className="mt-1 text-xs italic text-[var(--fc-muted)]">* Grades may vary by species.</p>
        </div>
      </div>

      <div className="mt-8 space-y-4" role="radiogroup" aria-label="Wood grade">
        {gradesCustomizer.map((g, i) => {
          const active = selected?.id === g.id
          return (
            <motion.button
              key={g.id}
              type="button"
              role="radio"
              aria-checked={active}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(g)}
              className={`flex w-full flex-col overflow-hidden rounded-xl border-2 text-left transition sm:flex-row ${
                active
                  ? 'border-[var(--fc-accent)] ring-2 ring-[var(--fc-accent-light)]/40'
                  : 'border-[var(--fc-border)] hover:border-[var(--fc-accent-light)]'
              }`}
            >
              <div className="relative h-48 w-full shrink-0 sm:h-auto sm:min-h-[220px] sm:w-56">
                <Image src={g.image} alt="" fill className="object-cover" sizes="224px" />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-[var(--fc-foreground)]">{g.name}</h3>
                  {g.popular && (
                    <span className="rounded-full bg-[var(--fc-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Most Popular
                    </span>
                  )}
                  {active && <Check className="ml-auto h-5 w-5 text-[var(--fc-accent)] sm:ml-0" aria-hidden />}
                </div>
                <p className="mt-1 text-sm font-medium text-[var(--fc-accent)]">{g.subtitle}</p>
                <p className="mt-2 text-sm text-[var(--fc-muted)]">{g.description}</p>
                <ul className="mt-3 list-inside list-disc text-sm text-[var(--fc-foreground)]">
                  {g.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-semibold text-[var(--fc-foreground)]">
                  Price guide: <span className="tracking-tight text-[var(--fc-accent)]">{priceDots(g.priceLevel)}</span>
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>

      <p className="mt-8 text-center text-xs font-medium text-[var(--fc-muted)]">
        Most Uniform <span className="mx-2">—</span> Select & Better · Euro Character · #1 Common · #2 Common{' '}
        <span className="mx-2">—</span> Most Character
      </p>
    </section>
  )
}
