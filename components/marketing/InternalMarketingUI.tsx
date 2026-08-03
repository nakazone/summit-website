'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTA } from '@/components/ui/CTA'

/** Shared visual language for internal Services / Flooring prototypes. */

export function ImReveal({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  return (
    <div className={cn('sf-reveal', className)} style={{ animationDelay: `${delayMs}ms` }}>
      {children}
    </div>
  )
}

const angularClip =
  'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'

/** Full-bleed hero — solid light copy panel for reliable contrast over floor photos. */
export function InternalPageHero({
  imageSrc,
  imageAlt,
  kicker,
  headline,
  children,
  priority = true,
}: {
  imageSrc: string
  imageAlt: string
  kicker: string
  headline: ReactNode
  children: ReactNode
  priority?: boolean
}) {
  return (
    <section className="relative flex min-h-[88vh] min-h-[88dvh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-32 lg:min-h-screen">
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
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-primary/45 to-black/35"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20"
          aria-hidden
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white summit-mountain-edge-top"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
        <div
          className="w-full max-w-2xl border border-primary/10 bg-[#f7f3ec] px-6 py-8 text-center shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] sm:px-9 sm:py-10 lg:max-w-3xl"
          style={{ clipPath: angularClip }}
        >
          <p className="summit-section-label mb-4 text-secondary-800">{kicker}</p>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.25rem]">
            {headline}
          </h1>
          <div className="mx-auto summit-accent-line mt-5" />
          <div className="mt-6 space-y-3 text-base leading-relaxed text-primary/80 sm:text-lg [&_p]:text-primary/80">
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ImHeroActions({
  primaryLabel,
  primaryHref = '/free-estimate',
  secondaryLabel,
  secondaryHref,
}: {
  primaryLabel: string
  primaryHref?: string
  secondaryLabel: string
  secondaryHref: string
}) {
  return (
    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <CTA href={primaryHref} variant="primary" className="px-8 py-4 text-lg">
        {primaryLabel}
      </CTA>
      <a href={secondaryHref} className="cta-button-secondary px-8 py-4 text-center text-lg">
        {secondaryLabel}
      </a>
    </div>
  )
}

export function ImSection({
  children,
  tone = 'white',
  className,
}: {
  children: ReactNode
  tone?: 'white' | 'warm' | 'dark' | 'ink'
  className?: string
}) {
  const toneClass =
    tone === 'warm'
      ? 'bg-secondary-50'
      : tone === 'dark'
        ? 'bg-primary text-white'
        : tone === 'ink'
          ? 'bg-[#121214] text-white'
          : 'bg-white'

  return (
    <section className={cn('py-16 lg:py-24', toneClass, className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

export function ImHeading({
  label,
  title,
  intro,
  light = false,
  className,
}: {
  label?: string
  title: string
  intro?: string
  light?: boolean
  className?: string
}) {
  return (
    <ImReveal className={cn('max-w-3xl', className)}>
      {label ? (
        <p className={cn('summit-section-label mb-3', light ? 'text-secondary' : '')}>{label}</p>
      ) : null}
      <h2
        className={cn(
          'text-3xl font-extrabold tracking-tight sm:text-4xl',
          light ? 'text-white' : 'text-primary',
        )}
      >
        {title}
      </h2>
      <div className={cn('summit-accent-line mt-4', light ? 'bg-secondary' : '')} />
      {intro ? (
        <p
          className={cn(
            'mt-5 text-lg leading-relaxed',
            light ? 'text-white/75' : 'text-text-light',
          )}
        >
          {intro}
        </p>
      ) : null}
    </ImReveal>
  )
}

export function ImAngularCard({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  return (
    <ImReveal delayMs={delayMs} className={className}>
      <div
        className="h-full border border-primary/10 bg-white p-6 shadow-[0_16px_48px_-28px_rgba(28,28,31,0.5)] transition hover:border-secondary/50"
        style={{ clipPath: angularClip }}
      >
        {children}
      </div>
    </ImReveal>
  )
}

export function ImIconBadge({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center bg-primary text-secondary">
      {children}
    </div>
  )
}

export function ImCheckList({
  items,
  light = false,
}: {
  items: string[]
  light?: boolean
}) {
  return (
    <ul className="space-y-3">
      {items.map((line) => (
        <li
          key={line}
          className={cn(
            'flex items-start gap-3 text-base leading-relaxed',
            light ? 'text-white/85' : 'text-gray-800',
          )}
        >
          <CheckCircle2
            className={cn('mt-0.5 h-5 w-5 shrink-0', light ? 'text-secondary' : 'text-primary')}
            aria-hidden
          />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  )
}

export function ImProcessSteps({ steps }: { steps: string[] }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
      {steps.map((label, i) => (
        <ImReveal key={label} delayMs={60 + i * 50} className="relative text-left lg:text-center">
          <span className="summit-editorial-num absolute -left-1 -top-6 hidden lg:block">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div
            className="relative border border-primary/10 bg-white px-4 py-5 pt-8 lg:mx-auto"
            style={{ clipPath: angularClip }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary lg:hidden">
              Step {i + 1}
            </p>
            <p className="mt-2 text-sm font-semibold leading-snug text-primary lg:mt-0">{label}</p>
          </div>
        </ImReveal>
      ))}
    </div>
  )
}

export function ImMidCtaBand({
  title,
  items,
  ctaLabel,
  note,
  body,
}: {
  title: string
  items?: string[]
  ctaLabel: string
  note?: string
  body?: string
}) {
  return (
    <ImSection tone="ink" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-secondary/15 summit-mountain-edge-bottom"
        aria-hidden
      />
      <ImHeading label="Next step" title={title} light className="mx-auto text-center" />
      <ImReveal className="mx-auto mt-8 max-w-lg text-center">
        {body ? <p className="mb-5 text-base text-white/70">{body}</p> : null}
        {items && items.length > 0 ? (
          <div className="mx-auto max-w-md text-left">
            <ImCheckList items={items} light />
          </div>
        ) : null}
        <div className="mt-9">
          <CTA href="/free-estimate" variant="primary" className="px-10 py-4 text-lg">
            {ctaLabel}
          </CTA>
        </div>
        {note ? <p className="mt-4 text-sm text-white/55">{note}</p> : null}
      </ImReveal>
    </ImSection>
  )
}

export function ImFinalCtaBand({
  headline,
  body,
  primaryLabel,
  secondaryLabel,
  secondaryHref,
  footnote,
}: {
  headline: string
  body: string
  primaryLabel: string
  secondaryLabel: string
  secondaryHref: string
  footnote?: string
}) {
  return (
    <ImSection tone="dark" className="relative overflow-hidden">
      <div className="mx-auto max-w-3xl text-center">
        <ImReveal>
          <p className="summit-section-label mb-4 text-secondary">Summit Flooring</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {headline}
          </h2>
          <div className="mx-auto mt-4 h-px w-14 bg-secondary/70" />
          <p className="mt-5 text-lg text-white/75">{body}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTA href="/free-estimate" variant="primary" className="px-8 py-4 text-lg">
              {primaryLabel}
            </CTA>
            <a href={secondaryHref} className="cta-button-outline-dark px-8 py-4 text-lg">
              {secondaryLabel}
            </a>
          </div>
          {footnote ? <p className="mt-8 text-sm text-white/50">{footnote}</p> : null}
        </ImReveal>
      </div>
    </ImSection>
  )
}
