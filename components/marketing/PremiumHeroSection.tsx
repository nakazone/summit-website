import type { ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * Full-bleed marketing hero used on Site-Finished Wood and matched across
 * flooring + services pages (background image, gradients, centered content slot).
 */
export function PremiumHeroSection({
  imageSrc,
  imageAlt,
  priority = true,
  sectionClassName,
  innerClassName,
  children,
}: {
  imageSrc: string
  imageAlt: string
  priority?: boolean
  sectionClassName?: string
  innerClassName?: string
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'relative flex min-h-screen min-h-[100dvh] min-h-[100svh] flex-col justify-center py-16 md:py-20',
        sectionClassName,
      )}
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover object-center opacity-60"
          sizes="100vw"
          priority={priority}
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary-900/18 via-primary/12 to-primary-600/10"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/10"
          aria-hidden
        />
      </div>
      <div
        className={cn('relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', innerClassName)}
      >
        {children}
      </div>
    </section>
  )
}

/** Frosted panel — same chrome as /flooring/site-finished-wood hero card. */
export function PremiumHeroGlassPanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/55 bg-white/75 px-6 py-8 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.12)] backdrop-blur-md ring-1 ring-black/[0.04] sm:px-9 sm:py-10',
        className,
      )}
    >
      {children}
    </div>
  )
}
