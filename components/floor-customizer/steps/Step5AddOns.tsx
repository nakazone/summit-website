'use client'

import { motion } from 'framer-motion'
import { Check, Shield } from 'lucide-react'

type Props = {
  highTrafficSelected: boolean
  onToggleHighTraffic: () => void
}

export function Step5AddOns({ highTrafficSelected, onToggleHighTraffic }: Props) {
  return (
    <section
      id="fc-step-5"
      className="scroll-mt-28 rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-card)] p-5 shadow-sm sm:p-8"
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--fc-accent)] text-sm font-bold text-white">
          5
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--fc-foreground)] sm:text-3xl">
            Step 5 · Enhance Your Floor
          </h2>
          <p className="mt-1 text-sm text-[var(--fc-muted)] sm:text-base">
            Optional upgrades applied during the finishing process.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <motion.div
          layout
          className={`rounded-xl border-2 bg-white p-6 transition-[border-color,box-shadow] sm:p-8 ${
            highTrafficSelected
              ? 'border-[var(--fc-accent)] shadow-md ring-2 ring-[var(--fc-accent-light)]/30'
              : 'border-[var(--fc-border)] shadow-sm'
          }`}
        >
          <p className="mb-4 inline-block rounded-sm border border-[var(--fc-accent-light)] bg-[var(--fc-highlight)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--fc-accent)]">
            ★ Most requested add-on
          </p>
          {highTrafficSelected && (
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--fc-accent)]">Added ✓</p>
          )}
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-8 w-8 shrink-0 text-[var(--fc-accent)]" aria-hidden />
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold text-[var(--fc-foreground)]">High Traffic Coat</h3>
              <p className="mt-1 text-sm text-[var(--fc-muted)]">Extra layer of protection for busy households</p>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">Recommended for</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[var(--fc-foreground)]">
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
                    Families with kids or pets
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
                    Open-plan kitchens and living areas
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
                    Rental properties and investment homes
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fc-accent)]" aria-hidden />
                    Entryways, hallways, and staircases
                  </li>
                </ul>
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fc-muted)]">What it includes</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--fc-foreground)]">
                  <li>Additional topcoat layer applied after standard finish</li>
                  <li>30–40% more wear resistance vs. standard finish</li>
                  <li>Extends refinishing cycle by 2–4 years</li>
                  <li>Compatible with both water-based and oil-based finishes</li>
                  <li>Same sheen as your selected finish</li>
                </ul>
              </div>
              <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--fc-border)] bg-[var(--fc-background)] p-4">
                <input
                  type="checkbox"
                  checked={highTrafficSelected}
                  onChange={onToggleHighTraffic}
                  className="h-5 w-5 shrink-0 rounded border-[var(--fc-border)] text-[var(--fc-accent)] focus:ring-[var(--fc-accent)]"
                />
                <span className="text-sm font-semibold text-[var(--fc-foreground)]">Add High Traffic Coat</span>
              </label>
              <p className="mt-3 text-xs text-[var(--fc-muted)]">Ask us about pricing during your free estimate.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
