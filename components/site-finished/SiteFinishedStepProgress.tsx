'use client'

import { useEffect, useState } from 'react'

const STEP_IDS = ['site-finished-step-1', 'site-finished-step-2', 'site-finished-step-3'] as const
const STEP_LABELS = ['Wood Species', 'Grade', 'Stain Color'] as const

export function SiteFinishedStepProgress() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const elements = STEP_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (elements.length === 0) return

    const ratios = new Map<Element, number>()

    const update = () => {
      let bestIdx = 0
      let bestRatio = -1
      elements.forEach((el, idx) => {
        const r = ratios.get(el) ?? 0
        if (r > bestRatio) {
          bestRatio = r
          bestIdx = idx
        }
      })
      if (bestRatio <= 0) {
        const docEl = document.documentElement
        const scrollMid = docEl.scrollTop + window.innerHeight * 0.35
        let closest = 0
        let dist = Infinity
        elements.forEach((el, idx) => {
          const top = el.getBoundingClientRect().top + docEl.scrollTop
          const d = Math.abs(top - scrollMid)
          if (d < dist) {
            dist = d
            closest = idx
          }
        })
        bestIdx = closest
      }
      setActive(bestIdx)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          ratios.set(en.target, en.intersectionRatio)
        }
        update()
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1], rootMargin: '-12% 0px -55% 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', update, { passive: true })
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div className="sticky top-20 z-40 hidden border-b border-primary-100 bg-white/95 py-3 shadow-sm backdrop-blur-md md:flex md:top-24 md:justify-center">
      <nav
        className="grid w-full max-w-5xl grid-cols-3 gap-3 px-4 font-sans sm:gap-4 sm:px-6"
        aria-label="Configurator steps"
      >
        {STEP_LABELS.map((label, i) => {
          const isActive = i === active
          return (
            <div
              key={label}
              className="flex min-w-0 flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center sm:gap-2 sm:text-left"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                  isActive
                    ? 'bg-primary text-white shadow-md ring-2 ring-secondary/40'
                    : 'bg-bg-light text-text-muted ring-1 ring-primary-100'
                }`}
                aria-current={isActive ? 'step' : undefined}
              >
                {i + 1}
              </span>
              <span
                className={`max-w-full text-[11px] font-semibold uppercase leading-tight tracking-wide text-pretty sm:text-xs lg:text-sm ${
                  isActive ? 'text-primary' : 'text-text-muted'
                }`}
              >
                {label}
              </span>
            </div>
          )
        })}
      </nav>
    </div>
  )
}
