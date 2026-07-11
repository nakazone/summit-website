'use client'

import { useEffect, useRef } from 'react'
import { CTA } from '@/components/ui/CTA'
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
    <section className="relative text-white min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full z-0" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ 
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        >
          <source src="/videos/0424.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay mais claro para vídeo aparecer */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/40 to-primary/50 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full flex items-center justify-center min-h-screen">
        <div className="max-w-3xl text-center w-full">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance drop-shadow-lg">
            Denver Hardwood, LVP &amp; Floor Refinishing
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-white/95 drop-shadow-md">
            Installation, sanding, and refinishing for homeowners and investors across the Denver metro
            and Front Range. Free estimates and clear timelines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTA href="/free-estimate" variant="primary" className="text-lg px-8 py-4">
              Get Free Estimate
            </CTA>
            <a
              href={SITE_PHONE_TEL}
              className="cta-button-secondary text-lg px-8 py-4 flex items-center justify-center gap-2"
            >
              <Phone className="h-5 w-5" />
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm">
            {/* Google Reviews Badge */}
            <div className="inline-block bg-white/15 border border-white/30 rounded-md px-4 py-2 backdrop-blur-sm">
              <div className="text-secondary text-base font-semibold mb-1 text-center tracking-wider">
                ★★★★★ Google Reviews
              </div>
              <div className="text-white/95 text-xs font-semibold text-center uppercase tracking-wide">
                Hardwood Flooring Specialists
              </div>
            </div>
            
            {/* Other Tags */}
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="inline-block bg-white/15 border border-white/30 rounded-md px-3 py-1 text-xs font-semibold text-white/95 uppercase tracking-wide backdrop-blur-sm">
                Licensed & Insured
              </span>
              <span className="inline-block bg-white/15 border border-white/30 rounded-md px-3 py-1 text-xs font-semibold text-white/95 uppercase tracking-wide backdrop-blur-sm">
                Premium Materials
              </span>
              <span className="inline-block bg-white/15 border border-white/30 rounded-md px-3 py-1 text-xs font-semibold text-white/95 uppercase tracking-wide backdrop-blur-sm">
                Local Company
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
