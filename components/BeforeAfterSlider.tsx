'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Draggable before/after image comparison (16:9). Supports pointer + touch drag and keyboard (5% steps) on the handle.
 *
 * @param beforeSrc / afterSrc - Image URLs under /public or remote.
 * @param beforeAlt / afterAlt - Accessible labels.
 * @param projectLabel - Optional caption below the slider (figcaption).
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  projectLabel,
  presentation = 'default',
}: {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  projectLabel?: string
  /** `fullscreen` = tall viewport-style track (services / marketing); `default` = 16:9. */
  presentation?: 'default' | 'fullscreen'
}) {
  const [pct, setPct] = useState(50)
  const [trackWidth, setTrackWidth] = useState(0)
  const dragging = useRef(false)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setTrackWidth(el.offsetWidth))
    ro.observe(el)
    setTrackWidth(el.offsetWidth)
    return () => ro.disconnect()
  }, [])

  const setFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = Math.min(Math.max(clientX - r.left, 0), r.width)
    setPct(Math.round((x / r.width) * 100))
  }, [])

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

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault()
    dragging.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    setFromClientX(e.clientX)
  }

  const onPointerUp = () => {
    dragging.current = false
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPct((p) => Math.max(0, p - 5))
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPct((p) => Math.min(100, p + 5))
    }
  }

  const trackClassName =
    presentation === 'fullscreen'
      ? 'relative min-h-[72dvh] min-h-[72svh] w-full max-h-[920px] overflow-hidden rounded-xl bg-gray-200 shadow-md select-none sm:min-h-[68vh]'
      : 'relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-200 shadow-md select-none'

  /** Handle left → mostly “after” visible: show After badge only. Handle right → mostly “before”: show Before only. At 50%, both. */
  const showAfterBadge = pct <= 50
  const showBeforeBadge = pct >= 50
  const badgeTransition = 'transition-opacity duration-200'

  return (
    <figure className="w-full">
      <div
        ref={trackRef}
        className={trackClassName}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 896px"
          priority={false}
        />
        <span
          className={`pointer-events-none absolute right-3 top-3 z-10 rounded bg-black/55 px-2 py-0.5 text-xs font-semibold text-white ${badgeTransition} ${showAfterBadge ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={!showAfterBadge}
        >
          After
        </span>

        <div
          className="absolute inset-y-0 left-0 z-[1] overflow-hidden"
          style={{ width: `${pct}%` }}
        >
          <div className="relative h-full" style={{ width: trackWidth || '100%' }}>
            <Image
              src={beforeSrc}
              alt={beforeAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority={false}
            />
          </div>
        </div>
        <span
          className={`pointer-events-none absolute left-3 top-3 z-10 rounded bg-black/55 px-2 py-0.5 text-xs font-semibold text-white ${badgeTransition} ${showBeforeBadge ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={!showBeforeBadge}
        >
          Before
        </span>

        <div
          className="absolute inset-y-0 z-20 w-1 cursor-ew-resize bg-white shadow"
          style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <button
            type="button"
            tabIndex={0}
            aria-label={`Drag to compare before and after, position ${pct} percent`}
            className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onKeyDown={onKeyDown}
            onPointerDown={(e) => {
              e.stopPropagation()
              onPointerDown(e)
            }}
          >
            <span className="text-lg leading-none" aria-hidden>
              ↔
            </span>
          </button>
        </div>
      </div>
      {projectLabel && (
        <figcaption className="mt-2 text-center text-sm text-gray-600">{projectLabel}</figcaption>
      )}
    </figure>
  )
}
