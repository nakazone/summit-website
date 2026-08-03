'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

const MAX_TILT_X = 7
const MAX_TILT_Y = 8
const LERP = 0.12
const STATIC_TILT = { rx: 6, ry: -3 }

const CHEVRON_ROWS = 12
const PLANKS_PER_ROW = 10

const WOOD_TONES = [
  'linear-gradient(135deg, #c8a882 0%, #a88962 38%, #8f7350 72%, #7a6044 100%)',
  'linear-gradient(145deg, #d6c4a8 0%, #b89a72 42%, #9c7f56 78%, #86693f 100%)',
  'linear-gradient(125deg, #bcae92 0%, #9a8160 40%, #806845 80%, #6a5538 100%)',
  'linear-gradient(155deg, #e0d0b4 0%, #c4a882 35%, #a88a62 70%, #907250 100%)',
  'linear-gradient(140deg, #b89668 0%, #9a7a52 45%, #806340 85%, #6b5234 100%)',
]

type DeviceOrientationPermission = {
  requestPermission?: () => Promise<'granted' | 'denied' | 'default'>
}

function ChevronFloor() {
  const planks = useMemo(() => {
    const items: { key: string; tone: string; mirror: boolean }[] = []
    for (let row = 0; row < CHEVRON_ROWS; row++) {
      for (let col = 0; col < PLANKS_PER_ROW; col++) {
        items.push({
          key: `${row}-${col}`,
          tone: WOOD_TONES[(row * 3 + col) % WOOD_TONES.length],
          mirror: (row + col) % 2 === 1,
        })
      }
    }
    return items
  }, [])

  return (
    <div className="absolute inset-0 origin-center" style={{ transformStyle: 'preserve-3d' }}>
      <div
        className="absolute left-1/2 top-[22%] h-[145%] w-[180%] -translate-x-1/2"
        style={{
          transform: 'rotateX(62deg) translateZ(0)',
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 0%',
        }}
      >
        <div
          className="absolute inset-0 grid gap-[2px] p-[2px]"
          style={{
            gridTemplateColumns: `repeat(${PLANKS_PER_ROW}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${CHEVRON_ROWS}, minmax(0, 1fr))`,
            background: '#2a2118',
            aspectRatio: '16 / 10',
          }}
        >
          {planks.map((p) => (
            <div
              key={p.key}
              className="relative overflow-hidden"
              style={{
                backgroundImage: p.tone,
                transform: p.mirror ? 'scaleX(-1)' : undefined,
                clipPath: 'polygon(0 0, 100% 0, 100% 55%, 50% 100%, 0 55%)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,245,220,0.18), inset 0 -1px 0 rgba(40,25,10,0.35)',
              }}
            >
              <div
                className="absolute inset-0 opacity-30 mix-blend-soft-light"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, transparent 0 6px, rgba(255,255,255,0.05) 6px 7px), repeating-linear-gradient(0deg, transparent 0 10px, rgba(0,0,0,0.06) 10px 11px)',
                }}
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    </div>
  )
}

export function HeroFloorTilt() {
  const sectionRef = useRef<HTMLElement>(null)
  const floorGroupRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const mountainRef = useRef<HTMLDivElement>(null)

  const target = useRef({ nx: 0, ny: 0 })
  const current = useRef({ nx: 0, ny: 0 })
  const glowPos = useRef({ x: 50, y: 48 })
  const pointerRaf = useRef(0)
  const animRaf = useRef(0)
  const latestPointer = useRef<{ clientX: number; clientY: number } | null>(null)

  const [reduceMotion, setReduceMotion] = useState(false)
  const [showTiltHint, setShowTiltHint] = useState(false)
  const [gyroEnabled, setGyroEnabled] = useState(false)
  const orientHandlerRef = useRef<((e: DeviceOrientationEvent) => void) | null>(null)

  const applyTransforms = useCallback((nx: number, ny: number) => {
    const rx = -ny * MAX_TILT_X
    const ry = nx * MAX_TILT_Y
    if (floorGroupRef.current) {
      floorGroupRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
    }
    if (mountainRef.current) {
      mountainRef.current.style.transform = `translate3d(${nx * 3}px, ${ny * 2}px, 0)`
    }
    if (glowRef.current) {
      glowRef.current.style.left = `${glowPos.current.x}%`
      glowRef.current.style.top = `${glowPos.current.y}%`
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      if (floorGroupRef.current) {
        floorGroupRef.current.style.transform = `rotateX(${STATIC_TILT.rx}deg) rotateY(${STATIC_TILT.ry}deg)`
      }
      if (mountainRef.current) {
        mountainRef.current.style.transform = 'translate3d(0,0,0)'
      }
      return
    }

    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (coarse && typeof window.DeviceOrientationEvent !== 'undefined') {
      setShowTiltHint(true)
    }

    const tick = () => {
      current.current.nx += (target.current.nx - current.current.nx) * LERP
      current.current.ny += (target.current.ny - current.current.ny) * LERP
      applyTransforms(current.current.nx, current.current.ny)
      animRaf.current = requestAnimationFrame(tick)
    }
    animRaf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRaf.current)
  }, [reduceMotion, applyTransforms])

  const processPointer = useCallback(() => {
    pointerRaf.current = 0
    const ptr = latestPointer.current
    const el = sectionRef.current
    if (!ptr || !el) return
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) return
    const nx = ((ptr.clientX - r.left) / r.width - 0.5) * 2
    const ny = ((ptr.clientY - r.top) / r.height - 0.5) * 2
    target.current = {
      nx: Math.max(-1, Math.min(1, nx)),
      ny: Math.max(-1, Math.min(1, ny)),
    }
    glowPos.current = {
      x: ((ptr.clientX - r.left) / r.width) * 100,
      y: ((ptr.clientY - r.top) / r.height) * 100,
    }
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const el = sectionRef.current
    if (!el) return

    const onPointerMove = (e: PointerEvent) => {
      latestPointer.current = { clientX: e.clientX, clientY: e.clientY }
      if (!pointerRaf.current) {
        pointerRaf.current = requestAnimationFrame(processPointer)
      }
    }

    const onPointerLeave = () => {
      target.current = { nx: 0, ny: 0 }
    }

    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerleave', onPointerLeave)
    return () => {
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      if (pointerRaf.current) cancelAnimationFrame(pointerRaf.current)
    }
  }, [reduceMotion, processPointer])

  const enableGyro = useCallback(async () => {
    if (reduceMotion || gyroEnabled) return
    setShowTiltHint(false)

    try {
      const DOE = window.DeviceOrientationEvent as unknown as DeviceOrientationPermission
      if (typeof DOE.requestPermission === 'function') {
        const permission = await DOE.requestPermission()
        if (permission !== 'granted') return
      }
    } catch {
      return
    }

    const onOrient = (e: DeviceOrientationEvent) => {
      const beta = e.beta ?? 0
      const gamma = e.gamma ?? 0
      const ny = Math.max(-1, Math.min(1, (beta - 45) / 35))
      const nx = Math.max(-1, Math.min(1, gamma / 35))
      target.current = { nx, ny }
      glowPos.current = {
        x: 50 + nx * 28,
        y: 48 + ny * 22,
      }
    }

    orientHandlerRef.current = onOrient
    window.addEventListener('deviceorientation', onOrient)
    setGyroEnabled(true)
  }, [reduceMotion, gyroEnabled])

  useEffect(() => {
    return () => {
      if (orientHandlerRef.current) {
        window.removeEventListener('deviceorientation', orientHandlerRef.current)
        orientHandlerRef.current = null
      }
    }
  }, [])

  const onFirstTouch = useCallback(() => {
    if (!showTiltHint || gyroEnabled) return
    void enableGyro()
  }, [showTiltHint, gyroEnabled, enableGyro])

  return (
    <section
      ref={sectionRef}
      onPointerDown={onFirstTouch}
      className="relative flex min-h-screen items-center overflow-hidden text-white"
      style={{ perspective: '1200px' }}
    >
      {/* Scene backdrop */}
      <div className="absolute inset-0 z-0 bg-[#0c0b0a]" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#1a1612] to-[#0a0908]" />

        {/* Mountain silhouette — far layer */}
        <div
          ref={mountainRef}
          className="pointer-events-none absolute inset-x-0 top-[6%] z-[1] mx-auto h-[34vh] max-h-[360px] w-[min(94%,1020px)] opacity-[0.22] will-change-transform"
          style={{ transform: 'translate3d(0,0,0)' }}
        >
          <svg viewBox="0 0 1000 420" className="h-full w-full" preserveAspectRatio="xMidYMax meet">
            <path
              d="M0 420 L180 210 L280 290 L420 90 L500 170 L580 40 L720 250 L820 160 L1000 420 Z"
              fill="currentColor"
              className="text-secondary"
            />
            <path
              d="M420 90 L500 170 L580 40 L545 40 L500 95 L460 40 Z"
              fill="currentColor"
              className="text-white/35"
            />
          </svg>
        </div>

        {/* Floor tilt group */}
        <div
          className="absolute inset-0 z-[2] flex items-stretch justify-center"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={floorGroupRef}
            className="relative h-full w-full will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              transform: reduceMotion
                ? `rotateX(${STATIC_TILT.rx}deg) rotateY(${STATIC_TILT.ry}deg)`
                : 'rotateX(0deg) rotateY(0deg)',
            }}
          >
            <ChevronFloor />
          </div>
        </div>

        {/* Cursor / gyro gold reflection */}
        {!reduceMotion && (
          <div
            ref={glowRef}
            className="pointer-events-none absolute z-[3] h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 mix-blend-soft-light will-change-transform"
            style={{
              left: '50%',
              top: '48%',
              background:
                'radial-gradient(circle, rgba(214,196,168,0.55) 0%, rgba(196,176,140,0.22) 35%, transparent 68%)',
            }}
          />
        )}

        {/* Readability overlays */}
        <div className="absolute inset-0 z-[4] bg-gradient-to-t from-black/90 via-primary/55 to-black/45" />
        <div className="absolute inset-0 z-[4] bg-gradient-to-r from-black/65 via-transparent to-black/40" />
      </div>

      {/* Content — front layer */}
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

      {showTiltHint && !reduceMotion && !gyroEnabled && (
        <button
          type="button"
          onClick={() => void enableGyro()}
          className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm transition hover:border-secondary/50 hover:text-secondary"
        >
          Incline o celular
        </button>
      )}
    </section>
  )
}
