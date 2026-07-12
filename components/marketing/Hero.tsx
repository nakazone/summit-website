'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedMetadata = () => {
      video.play().catch(() => {
        /* Autoplay may be blocked; muted video usually plays */
      })
    }

    const handleCanPlay = () => {
      video.play().catch(() => {})
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('canplay', handleCanPlay)
    video.load()

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('canplay', handleCanPlay)
    }
  }, [])

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden text-white">
      <div className="absolute inset-0 z-0 h-full w-full" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute left-0 top-0 h-full w-full object-cover"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        >
          <source src="/videos/0424.mp4" type="video/mp4" />
        </video>

        {/* Dramatic summit overlay — dark base rising to lighter center */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-primary/75 to-black/55" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
        {/* Subtle peak silhouette at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10 h-32 bg-gradient-to-t from-primary to-transparent opacity-90"
          style={{
            clipPath: 'polygon(0 100%, 0 40%, 20% 70%, 38% 30%, 55% 65%, 72% 20%, 88% 55%, 100% 25%, 100% 100%)',
          }}
        />
      </div>

      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div className="w-full max-w-3xl lg:max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="summit-section-label text-secondary">Denver · Colorado</span>
            <span className="h-px flex-1 max-w-[120px] bg-secondary/60" aria-hidden />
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
            <Link href="/free-estimate" className="summit-hero-cta text-lg">
              Get Free Estimate
            </Link>
            <a href={SITE_PHONE_TEL} className="summit-hero-cta-outline text-lg">
              <Phone className="h-5 w-5" />
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-secondary text-sm font-bold tracking-[0.15em]">★★★★★ GOOGLE REVIEWS</div>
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
