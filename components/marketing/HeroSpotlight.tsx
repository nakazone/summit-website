'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

/** Same-angle portfolio before/after pair. */
const BEFORE_SRC = '/assets/portfolio/beforeafter/1before.png'
const AFTER_SRC = '/assets/portfolio/beforeafter/1after.png'

const SPOT_SIZE = '180px'

export function HeroSpotlight() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [isCoarse, setIsCoarse] = useState(false)
  const [showHint, setShowHint] = useState(true)
  const [mobileShowAfter, setMobileShowAfter] = useState(false)

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarseMq = window.matchMedia('(pointer: coarse)')
    const apply = () => {
      setReduceMotion(motionMq.matches)
      setIsCoarse(coarseMq.matches)
    }
    apply()
    motionMq.addEventListener('change', apply)
    coarseMq.addEventListener('change', apply)
    return () => {
      motionMq.removeEventListener('change', apply)
      coarseMq.removeEventListener('change', apply)
    }
  }, [])

  useEffect(() => {
    if (reduceMotion || !isCoarse) return
    const id = window.setInterval(() => {
      setMobileShowAfter((v) => !v)
    }, 3000)
    return () => window.clearInterval(id)
  }, [reduceMotion, isCoarse])

  useEffect(() => {
    const el = sceneRef.current
    if (!el || reduceMotion || isCoarse) return
    el.style.setProperty('--spot-x', '50%')
    el.style.setProperty('--spot-y', '52%')
    el.style.setProperty('--spot-size', SPOT_SIZE)
  }, [reduceMotion, isCoarse])

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion || isCoarse) return
      const el = sceneRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
      el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
      if (showHint) setShowHint(false)
    },
    [reduceMotion, isCoarse, showHint],
  )

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden text-white"
      onMouseMove={onMouseMove}
    >
      <div
        ref={sceneRef}
        className="absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
        style={
          {
            '--spot-x': '50%',
            '--spot-y': '52%',
            '--spot-size': SPOT_SIZE,
          } as React.CSSProperties
        }
      >
        <Image
          src={BEFORE_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {reduceMotion && (
          <div className="absolute inset-0 opacity-50">
            <Image src={AFTER_SRC} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        )}

        {!reduceMotion && isCoarse && (
          <div
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
              mobileShowAfter ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image src={AFTER_SRC} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        )}

        {!reduceMotion && !isCoarse && (
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                'radial-gradient(circle var(--spot-size) at var(--spot-x) var(--spot-y), black 40%, transparent 100%)',
              maskImage:
                'radial-gradient(circle var(--spot-size) at var(--spot-x) var(--spot-y), black 40%, transparent 100%)',
            }}
          >
            <Image src={AFTER_SRC} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-primary/55 to-black/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-black/40" />
      </div>

      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div className="w-full max-w-3xl lg:max-w-4xl">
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

      {showHint && !reduceMotion && !isCoarse && (
        <p className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
          Mova o mouse para ver a transformação
        </p>
      )}
    </section>
  )
}
