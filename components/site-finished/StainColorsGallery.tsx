'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Star, X } from 'lucide-react'
import { stainColors, stainSwatchSrcForWood, type StainColor } from '@/data/stainColors'
import { stainGalleryWoodOptions } from '@/data/stainGalleryWoodOptions'

type CategoryFilter = 'all' | StainColor['category']

const PILL_ORDER: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'light', label: 'Light' },
  { key: 'medium', label: 'Medium' },
  { key: 'dark', label: 'Dark' },
  { key: 'gray', label: 'Gray' },
  { key: 'special', label: 'Special' },
]

function categoryLabel(c: StainColor['category']) {
  return c.charAt(0).toUpperCase() + c.slice(1)
}

export function StainColorsGallery() {
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [popularOnly, setPopularOnly] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [galleryWoodId, setGalleryWoodId] = useState(stainGalleryWoodOptions[0].id)

  const filtered = useMemo(() => {
    if (popularOnly) return stainColors.filter((s) => s.popular)
    if (category === 'all') return stainColors
    return stainColors.filter((s) => s.category === category)
  }, [category, popularOnly])

  const openAt = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => {
      if (i === null || filtered.length === 0) return i
      return (i - 1 + filtered.length) % filtered.length
    })
  }, [filtered.length])

  const goNext = useCallback(() => {
    setLightboxIndex((i) => {
      if (i === null || filtered.length === 0) return i
      return (i + 1) % filtered.length
    })
  }, [filtered.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [lightboxIndex, goPrev, goNext])

  const activeStain = lightboxIndex !== null ? filtered[lightboxIndex] : null
  const activeFullSrc =
    activeStain !== null ? stainSwatchSrcForWood(activeStain, galleryWoodId).fullSrc : null

  return (
    <div className="bg-bg-light py-10 font-sans lg:py-12" aria-labelledby="stain-gallery-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 id="stain-gallery-heading" className="text-center text-xl font-bold tracking-tight text-primary sm:text-2xl">
          Choose Your Stain Color
        </h3>
        <p className="mx-auto mt-3 max-w-3xl text-center text-lg text-text-light">
          Use the wood species selector below to preview reference swatches. Final color depends on your actual
          boards, grain, condition, and lighting.
        </p>
        <p className="mt-2 text-center text-sm text-text-muted">
          Stain colors by DuraSeal® — a Sherwin-Williams brand.
        </p>

        <div className="mt-8">
          <p id="stain-gallery-wood-label" className="text-center text-sm font-semibold text-primary">
            Wood species (stain reference)
          </p>
          <div
            className="mt-3 flex flex-wrap justify-center gap-2"
            role="listbox"
            aria-labelledby="stain-gallery-wood-label"
          >
            {stainGalleryWoodOptions.map((w) => {
              const active = w.id === galleryWoodId
              return (
                <button
                  key={w.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => setGalleryWoodId(w.id)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-primary text-white shadow-md ring-1 ring-primary-700'
                      : 'border border-primary-100 bg-white text-text-dark hover:border-secondary-300 hover:bg-secondary-50/60'
                  }`}
                >
                  {w.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
          <div className="flex flex-wrap gap-2 lg:min-w-0 lg:flex-1" role="tablist" aria-label="Filter by stain category">
            {PILL_ORDER.map(({ key, label }) => {
              const active = !popularOnly && category === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setPopularOnly(false)
                    setCategory(key)
                  }}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-primary text-white shadow-md ring-1 ring-primary-700'
                      : 'border border-primary-100 bg-white text-text-dark hover:border-secondary-300 hover:bg-secondary-50/60'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => setPopularOnly((p) => !p)}
            aria-pressed={popularOnly}
            className={`shrink-0 rounded-md border px-4 py-2 text-sm font-semibold transition ${
              popularOnly
                ? 'border-secondary-600 bg-secondary text-text-dark shadow-md'
                : 'border-primary-100 bg-white text-text-dark hover:border-secondary-300 hover:bg-secondary-50/60'
            }`}
          >
            Popular Picks
          </button>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-text-light">
            No stains match this filter. Try &apos;All&apos; to see the full collection.
          </p>
        ) : (
          <ul className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {filtered.map((stain, index) => {
              const { thumbnailSrc } = stainSwatchSrcForWood(stain, galleryWoodId)
              return (
                <li key={stain.id}>
                  <button
                    type="button"
                    onClick={() => openAt(index)}
                    className="group w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-primary-100 bg-white shadow-sm transition-transform duration-200 sm:group-hover:scale-[1.03] sm:group-hover:border-secondary-300 sm:group-hover:ring-2 sm:group-hover:ring-secondary/50">
                      <Image
                        src={thumbnailSrc}
                        alt={`${stain.name} stain reference swatch`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
                      />
                      {stain.popular ? (
                        <span
                          className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-md ring-2 ring-secondary/50"
                          aria-label="Popular stain"
                        >
                          <Star className="h-4 w-4 fill-current" aria-hidden />
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 truncate text-center text-xs font-medium text-text-dark">{stain.name}</p>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {activeStain && activeFullSrc !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="stain-lightbox-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80"
            aria-label="Close gallery"
            onClick={closeLightbox}
          />
          <div
            className="relative z-[101] max-h-[min(92dvh,920px)] w-full max-w-[min(100%,640px)] overflow-y-auto rounded-2xl border border-primary-100 bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-3 top-3 rounded-full p-2 text-text-muted hover:bg-bg-light focus-visible:outline focus-visible:outline-2 focus-visible:ring-2 focus-visible:ring-secondary"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative mx-auto mt-2 aspect-square max-h-[min(70vh,600px)] w-full max-w-[600px] rounded-xl border border-primary-100 bg-bg-light/50">
              <Image
                src={activeFullSrc}
                alt={`${activeStain.name} stain reference swatch`}
                fill
                className="object-contain"
                sizes="600px"
                priority
              />
            </div>
            <h3 id="stain-lightbox-title" className="mt-4 text-center text-xl font-bold text-primary">
              {activeStain.name}
            </h3>
            <p className="mt-2 text-center">
              <span className="inline-block rounded-md border border-secondary-200 bg-secondary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                {categoryLabel(activeStain.category)}
              </span>
            </p>
            <p className="mt-3 text-center text-sm text-text-muted">
              Reference swatch for the wood species selected above. Results vary with your boards and lighting.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 rounded-md border border-primary-100 bg-white px-4 py-2 text-sm font-semibold text-text-dark hover:border-secondary-200 hover:bg-bg-light"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 rounded-md border border-primary-100 bg-white px-4 py-2 text-sm font-semibold text-text-dark hover:border-secondary-200 hover:bg-bg-light"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 text-center">
              <Link
                href={`/contact?stain=${encodeURIComponent(activeStain.id)}&wood=${encodeURIComponent(galleryWoodId)}&source=stain-gallery`}
                className="cta-button text-sm"
              >
                Request a Sample
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
