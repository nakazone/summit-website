'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

const BEFORE_SRC = '/assets/portfolio/beforeafter/1before.png'
const AFTER_SRC = '/assets/portfolio/beforeafter/1after.png'

export function HeroCompareWipe() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const [pct, setPct] = useState(52)
  const [trackWidth, setTrackWidth] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [hint, setHint] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setTrackWidth(el.offsetWidth))
    ro.observe(el)
    setTrackWidth(el.offsetWidth)
    return () => ro.disconnect()
  }, [])

  const setFromClientX = useCallback(
    (clientX: number) => {
      const el = sceneRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      if (r.width <= 0) return
      const next = Math.round(((clientX - r.left) / r.width) * 100)
      setPct(Math.min(100, Math.max(0, next)))
      setHint(false)
    },
    [],
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (reduceMotion) return
      const coarse = window.matchMedia('(pointer: coarse)').matches
      if (coarse && !dragging.current) return
      if (!coarse || dragging.current) setFromClientX(e.clientX)
    },
    [reduceMotion, setFromClientX],
  )

  const onHandleDown = (e: React.PointerEvent) => {
    if (reduceMotion) return
    e.preventDefault()
    dragging.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }

  useEffect(() => {
    const up = () => {
      dragging.current = false
    }
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  const split = reduceMotion ? 50 : pct

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden text-white"
      onPointerMove={onPointerMove}
    >
      <div ref={sceneRef} className="absolute inset-0 z-0 h-full w-full select-none" aria-hidden="true">
        <Image src={AFTER_SRC} alt="" fill priority sizes="100vw" className="object-cover" />

        <div className="absolute inset-y-0 left-0 z-[1] overflow-hidden" style={{ width: `${split}%` }}>
          <div className="relative h-full" style={{ width: trackWidth || '100%' }}>
            <Image src={BEFORE_SRC} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        </div>

        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
        >
          <button
            type="button"
            tabIndex={0}
            aria-label={`Compare before and after, ${split} percent`}
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-primary text-lg text-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            onPointerDown={onHandleDown}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault()
                setPct((p) => Math.max(0, p - 4))
                setHint(false)
              }
              if (e.key === 'ArrowRight') {
                e.preventDefault()
                setPct((p) => Math.min(100, p + 4))
                setHint(false)
              }
            }}
          >
            ↔
          </button>
        </div>

        <span className="absolute left-4 top-4 z-10 rounded bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          Before
        </span>
        <span className="absolute right-4 top-4 z-10 rounded bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          After
        </span>

        <div className="pointer-events-none absolute inset-0 z-[2] bg-black/20" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-primary/35 to-black/30" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/50 via-transparent to-black/30" />
      </div>

      <div className="pointer-events-none relative z-20 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div className="pointer-events-auto w-full max-w-3xl lg:max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="summit-section-label text-secondary">Denver · Colorado</span>
            <span className="h-px max-w-[120px] flex-1 bg-secondary/60" aria-hidden />
          </div>

          <h1 className="mb-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-2xl sm:text-5xl lg:text-[3.75rem]">
            <span className="block text-secondary">Elevate</span>
            Denver Hardwood, LVP &amp; Floor Refinishing
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Installation, sanding, and refinishing for homeowners and investors across the Denver metro
            and Front Range. Free estimates and clear timelines.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/free-estimate" className="cta-button text-lg">
              Get Free Estimate
            </Link>
            <a href={SITE_PHONE_TEL} className="cta-button-outline-dark text-lg">
              <Phone className="h-5 w-5" />
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-bold tracking-[0.15em] text-secondary">★★★★★ GOOGLE REVIEWS</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-widest text-white/70">
                Hardwood Flooring Specialists
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Licensed & Insured', 'Premium Materials', 'Local Company'].map((tag) => (
                <span
                  key={tag}
                  className="border border-white/20 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/80 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {hint && !reduceMotion && (
        <p className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
          Arraste ou mova o mouse para comparar
        </p>
      )}
    </section>
  )
}
