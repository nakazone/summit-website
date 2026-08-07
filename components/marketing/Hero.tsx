'use client'

import { useEffect, useRef } from 'react'
import { Phone } from 'lucide-react'
import { HeroLeadForm } from '@/components/HeroLeadForm'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

/**
 * Simple home hero: full-bleed background video + lead form.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const tryPlay = () => {
      video.play().catch(() => {
        /* Autoplay may be blocked; muted usually works */
      })
    }

    video.addEventListener('loadedmetadata', tryPlay)
    video.addEventListener('canplay', tryPlay)
    video.load()

    return () => {
      video.removeEventListener('loadedmetadata', tryPlay)
      video.removeEventListener('canplay', tryPlay)
    }
  }, [])

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden text-white">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/assets/backgroundVideo.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-primary/65 to-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white summit-mountain-edge-top" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="summit-section-label mb-4 text-secondary">Summit Flooring · Denver</p>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-[3.25rem]">
              Denver Hardwood, LVP &amp; Floor Refinishing
            </h1>
            <div className="summit-accent-line mt-5 bg-secondary" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Installation, sanding, and refinishing for homeowners and investors across the Denver
              metro. Free estimates and clear timelines.
            </p>
            <a
              href={SITE_PHONE_TEL}
              className="cta-button-outline-dark mt-8 inline-flex items-center gap-2 px-6 py-3 text-base"
            >
              <Phone className="h-5 w-5" aria-hidden />
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <div
              className="border border-primary/10 bg-[#f7f3ec] p-6 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] sm:p-8"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
              }}
            >
              <h2 className="text-xl font-bold text-primary sm:text-2xl">Get your free estimate</h2>
              <p className="mt-2 text-sm text-primary/70">
                We&apos;ll respond within 1 business day — no obligation.
              </p>
              <div className="mt-6">
                <HeroLeadForm formId="home-hero-lead" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
