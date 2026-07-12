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
        'relative flex min-h-screen min-h-[100dvh] min-h-[100svh] flex-col justify-center overflow-hidden py-16 md:py-20',
        sectionClassName,
      )}
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority={priority}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-primary/70 to-black/50"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30"
          aria-hidden
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary to-transparent opacity-95"
          style={{
            clipPath: 'polygon(0 100%, 0 50%, 22% 80%, 45% 35%, 62% 70%, 78% 25%, 100% 60%, 100% 100%)',
          }}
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

/** Frosted panel — angular chrome matching Summit brand. */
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
        'border border-white/20 bg-primary/80 px-6 py-8 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-9 sm:py-10',
        className,
      )}
      style={{
        clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
      }}
    >
      {children}
    </div>
  )
}
