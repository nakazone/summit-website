'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

const RECENT = '/assets/portfolio/recentWork'

const BASE_SRC = `${RECENT}/${encodeURIComponent('Engineered - Castle Pines 4.png')}`
const MID_SRC = `${RECENT}/${encodeURIComponent('Hickory - Morrison - Clear Coat 7.png')}`
const NEAR_SRC = `${RECENT}/${encodeURIComponent('Red Oak - Boulder - Nutmag 5.png')}`

/** Horizontal plank bands — closer = larger depth multiplier. */
const PLANKS = [
  { src: MID_SRC, top: '8%', height: '18%', depth: 0.035, objectPosition: '50% 22%' },
  { src: NEAR_SRC, top: '38%', height: '20%', depth: 0.055, objectPosition: '50% 55%' },
  { src: MID_SRC, top: '68%', height: '22%', depth: 0.08, objectPosition: '50% 78%' },
] as const

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const baseLayerRef = useRef<HTMLDivElement>(null)
  const plankRefs = useRef<(HTMLDivElement | null)[]>([])
  const rafRef = useRef(0)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const [reduceMotion, setReduceMotion] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (reduceMotion) return

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08
      current.current.y += (target.current.y - current.current.y) * 0.08
      const { x, y } = current.current

      if (baseLayerRef.current) {
        baseLayerRef.current.style.transform = `translate3d(${x * 12}px, ${y * 10}px, 0) scale(1.1)`
      }
      PLANKS.forEach((plank, i) => {
        const node = plankRefs.current[i]
        if (!node) return
        node.style.transform = `translate3d(${x * plank.depth * 140}px, ${y * plank.depth * 100}px, 0)`
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) return
    const el = sectionRef.current
    if (!el) return

    const onPointerMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target.current = {
        x: ((e.clientX - r.left) / r.width - 0.5) * 2,
        y: ((e.clientY - r.top) / r.height - 0.5) * 2,
      }
    }

    const onPointerLeave = () => {
      target.current = { x: 0, y: 0 }
    }

    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -r.top / (r.height || 1)))
      target.current = {
        x: target.current.x * 0.9,
        y: Math.max(target.current.y * 0.5, progress * 0.85),
      }
    }

    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reduceMotion])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden text-white"
    >
      <div className="absolute inset-0 z-0 h-full w-full" aria-hidden="true">
        <div
          ref={baseLayerRef}
          className={`absolute inset-[-6%] will-change-transform transition-opacity duration-1000 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transform: 'translate3d(0,0,0) scale(1.1)' }}
        >
          <Image src={BASE_SRC} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>

        {PLANKS.map((plank, i) => (
          <div
            key={`${plank.src}-${i}`}
            ref={(node) => {
              plankRefs.current[i] = node
            }}
            className={`absolute left-[-4%] right-[-4%] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.35)] will-change-transform transition-opacity duration-1000 ${
              ready ? 'opacity-90' : 'opacity-0'
            }`}
            style={{
              top: plank.top,
              height: plank.height,
              transform: 'translate3d(0,0,0)',
              transitionDelay: `${180 + i * 100}ms`,
            }}
          >
            <div className="relative h-full w-full scale-110">
              <Image
                src={plank.src}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: plank.objectPosition }}
                priority={i === 0}
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/25" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-black/30" />
          </div>
        ))}

        {/* Dramatic summit overlay — dark base rising to lighter center */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-primary/75 to-black/55" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
      </div>

      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div
          className={`w-full max-w-3xl transition-all duration-1000 ease-out lg:max-w-4xl ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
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
    </section>
  )
}
