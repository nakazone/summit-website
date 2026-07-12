'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const RECENT_WORK_BASE = '/assets/portfolio/recentWork'

const GALLERY_ITEMS = [
  {
    src: `${RECENT_WORK_BASE}/${encodeURIComponent('Engineered - Castle Pines 4.png')}`,
    alt: 'Engineered wide-plank hardwood in a Castle Pines home',
    description: 'Engineered wide-plank — Castle Pines, CO',
  },
  {
    src: `${RECENT_WORK_BASE}/${encodeURIComponent('Hickory - Morrison - Clear Coat 7.png')}`,
    alt: 'Hickory floors with clear coat in Morrison, Colorado',
    description: 'Hickory, clear coat — Morrison, CO',
  },
  {
    src: `${RECENT_WORK_BASE}/${encodeURIComponent('Red Oak - Boulder - Nutmag 5.png')}`,
    alt: 'Red Oak with Nutmeg stain in Boulder, Colorado',
    description: 'Red Oak, Nutmeg stain — Boulder, CO',
  },
]

export function ContactGallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i === 0 ? GALLERY_ITEMS.length - 1 : i - 1))
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i === GALLERY_ITEMS.length - 1 ? 0 : i + 1))
  }, [])

  useEffect(() => {
    const t = setInterval(goNext, 5000)
    return () => clearInterval(t)
  }, [goNext])

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden border border-primary/10 bg-secondary-50/30">
      <div className="flex flex-1 flex-col min-h-0">
        <div className="relative min-h-[280px] flex-1 overflow-hidden sm:min-h-[340px] lg:min-h-[400px]">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-opacity duration-500 ease-in-out"
              style={{
                opacity: index === activeIndex ? 1 : 0,
                pointerEvents: index === activeIndex ? 'auto' : 'none',
                zIndex: index === activeIndex ? 1 : 0,
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={index === 0}
              />
              <div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent p-4 text-center text-sm font-medium text-white transition-all duration-500"
                style={{
                  opacity: index === activeIndex ? 1 : 0,
                  transform: index === activeIndex ? 'translateY(0)' : 'translateY(8px)',
                }}
              >
                {item.description}
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 bg-primary/80 text-white transition hover:border-secondary hover:bg-primary"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 bg-primary/80 text-white transition hover:border-secondary hover:bg-primary"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-primary/10 bg-white px-4 py-3">
          <div className="flex gap-1.5">
            {GALLERY_ITEMS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`h-1 transition-all ${i === activeIndex ? 'w-6 bg-secondary' : 'w-3 bg-primary/20'}`}
                aria-label={`Show image ${i + 1}`}
              />
            ))}
          </div>
          <Link href="/portfolio" className="text-xs font-semibold text-primary hover:text-secondary">
            View portfolio →
          </Link>
        </div>
      </div>
    </div>
  )
}
