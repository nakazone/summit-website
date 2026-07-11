'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { woodSpecies, type WoodSpecies } from '@/data/woodSpecies'
import { woodSpeciesPlaceholderClasses } from '@/data/woodSpeciesPlaceholders'
import { ImagePlaceholder } from '@/components/site-finished/ImagePlaceholder'

const JANKA_MAX = 2500

function formatJanka(n: number) {
  return `${n.toLocaleString('en-US')} lbf`
}

function jankaBarColor(score: number) {
  if (score >= 1300) return 'bg-primary-600'
  if (score >= 800) return 'bg-secondary-500'
  return 'bg-secondary-300'
}

function StabilityDots({ value }: { value: WoodSpecies['stability'] }) {
  const filled = value === 'low' ? 1 : value === 'medium' ? 2 : 3
  return (
    <div className="flex gap-1.5" aria-label={`Stability: ${value}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full ${i < filled ? 'bg-primary' : 'bg-primary-100'}`}
        />
      ))}
    </div>
  )
}

function GrainDots({ value }: { value: WoodSpecies['grainPattern'] }) {
  const filled = value === 'subtle' ? 1 : value === 'moderate' ? 2 : 3
  return (
    <div className="flex gap-1.5" aria-label={`Grain pattern: ${value}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full ${i < filled ? 'bg-primary' : 'bg-primary-100'}`}
        />
      ))}
    </div>
  )
}

function SpeciesCardImage({ species, className }: { species: WoodSpecies; className?: string }) {
  const [failed, setFailed] = useState(false)
  const ph = woodSpeciesPlaceholderClasses[species.id] ?? 'bg-stone-200 text-stone-800'

  if (failed) {
    return (
      <ImagePlaceholder label={species.name} className={`rounded-xl ${ph}`} />
    )
  }

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-primary-100 bg-bg-light ${className ?? ''}`}>
      <Image
        src={species.imageSrc}
        alt={species.name}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

export function WoodSpeciesSelector() {
  const [selected, setSelected] = useState<WoodSpecies>(woodSpecies[0])
  const [failedHero, setFailedHero] = useState(false)
  const detailRef = useRef<HTMLDivElement>(null)
  const select = useCallback((s: WoodSpecies) => {
    setSelected(s)
    requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }, [])

  const onCardKeyDown = (e: React.KeyboardEvent, s: WoodSpecies) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      select(s)
    }
  }

  useEffect(() => {
    setFailedHero(false)
  }, [selected.id])

  const heroPh = woodSpeciesPlaceholderClasses[selected.id] ?? 'bg-stone-200 text-stone-800'
  const fillPct = Math.min(100, (selected.jankaHardness / JANKA_MAX) * 100)

  return (
    <div className="bg-gradient-to-b from-white to-bg-light/90 py-10 font-sans lg:py-12" aria-labelledby="wood-species-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 id="wood-species-heading" className="text-center text-xl font-bold tracking-tight text-primary sm:text-2xl">
          Select Your Wood Species
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-text-light">
          Each species has unique hardness, color, and grain characteristics. Click to explore.
        </p>

        <div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="listbox"
          aria-label="Wood species"
        >
          {woodSpecies.map((s) => {
            const isSelected = selected.id === s.id
            return (
              <button
                key={s.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => select(s)}
                onKeyDown={(e) => onCardKeyDown(e, s)}
                className={`group rounded-2xl border bg-white p-3 text-left shadow-sm outline-none transition-all focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'border-secondary-300 ring-2 ring-secondary shadow-md'
                    : 'border-primary-100 hover:border-secondary-200 hover:shadow-md'
                }`}
              >
                <SpeciesCardImage species={s} />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-primary">{s.name}</h3>
                  <span className="rounded-full bg-bg-light px-2 py-0.5 text-xs font-semibold text-text-dark ring-1 ring-primary-100">
                    {formatJanka(s.jankaHardness)}
                  </span>
                  {s.popularChoice ? (
                    <span className="rounded-full border border-secondary-200 bg-secondary-50 px-2 py-0.5 text-xs font-semibold text-primary">
                      Popular Choice
                    </span>
                  ) : null}
                </div>
              </button>
            )
          })}
        </div>

        <div
          ref={detailRef}
          className="mt-12 rounded-2xl border border-primary-100 bg-white p-6 shadow-lg lg:p-10"
          aria-live="polite"
          aria-label={`Details for ${selected.name}`}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">
            <div className="w-full lg:w-[40%] lg:shrink-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-primary-100 bg-bg-light">
                {failedHero ? (
                  <ImagePlaceholder label={selected.name} className={`h-full min-h-[200px] rounded-xl ${heroPh}`} />
                ) : (
                  <Image
                    src={selected.imageSrc}
                    alt={selected.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    onError={() => setFailedHero(true)}
                  />
                )}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-2xl font-bold text-primary">{selected.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-text-light">{selected.description}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-primary-100 bg-bg-light/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Hardness</p>
                  <p className="mt-1 text-sm font-bold text-text-dark">{formatJanka(selected.jankaHardness)}</p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-primary-100">
                    <div
                      className={`h-full rounded-full transition-all ${jankaBarColor(selected.jankaHardness)}`}
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[10px] text-text-muted">Scale 0–2,500 lbf</p>
                </div>
                <div className="rounded-xl border border-primary-100 bg-bg-light/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Stability</p>
                  <p className="mt-1 capitalize text-sm font-bold text-text-dark">{selected.stability}</p>
                  <div className="mt-3">
                    <StabilityDots value={selected.stability} />
                  </div>
                </div>
                <div className="rounded-xl border border-primary-100 bg-bg-light/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Grain</p>
                  <p className="mt-1 capitalize text-sm font-bold text-text-dark">{selected.grainPattern}</p>
                  <div className="mt-3">
                    <GrainDots value={selected.grainPattern} />
                  </div>
                </div>
              </div>

              <p className="mt-6 text-sm text-text-light">
                <span className="font-medium text-text-dark">Natural color: </span>
                {selected.naturalColor}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.bestFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary-100 bg-primary-50 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href={`/free-estimate?wood=${encodeURIComponent(selected.id)}`}
                  className="cta-button gap-2"
                >
                  Get a Free Estimate Using {selected.name}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
