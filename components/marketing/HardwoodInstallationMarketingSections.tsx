import type { ReactNode } from 'react'
import {
  Gem,
  Shield,
  TrendingUp,
  Palette,
  LayoutGrid,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  hardwoodComparison,
  hardwoodDecision,
  hardwoodMidCta,
  hardwoodProcess,
  hardwoodTransform,
  hardwoodTrust,
  hardwoodValueProps,
} from '@/data/hardwoodInstallationMarketing'

const valueIcons = [Gem, Shield, TrendingUp, Palette, LayoutGrid]

function SectionShell({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  return (
    <div
      className={['sf-reveal', className].filter(Boolean).join(' ')}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  )
}

export function HardwoodInstallationMarketingSections() {
  return (
    <>
      {/* 2 — Value proposition */}
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="max-w-3xl">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">
              {hardwoodValueProps.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-primary-800/90">
              {hardwoodValueProps.hook}
            </p>
          </SectionShell>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hardwoodValueProps.bullets.map((item, i) => {
              const Icon = valueIcons[i] ?? LayoutGrid
              return (
                <SectionShell
                  key={item.title}
                  delayMs={80 + i * 60}
                  className="rounded-2xl border border-gray-200/90 bg-gray-50/50 p-6 shadow-sm ring-1 ring-black/[0.03] transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.line}</p>
                </SectionShell>
              )
            })}
          </div>

          <SectionShell className="mx-auto mt-12 max-w-3xl text-center" delayMs={120}>
            <p className="text-base font-medium leading-relaxed text-gray-700 sm:text-lg">
              {hardwoodValueProps.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      {/* 3 — Process / what we do */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{hardwoodProcess.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{hardwoodProcess.intro}</p>
          </SectionShell>

          <SectionShell className="mt-14" delayMs={100}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-4">
              {hardwoodProcess.steps.map((label, i) => (
                <div key={label} className="relative text-center md:px-1">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow-md">
                    {i + 1}
                  </div>
                  <p className="mt-4 text-sm font-medium leading-snug text-gray-800">{label}</p>
                </div>
              ))}
            </div>
          </SectionShell>

          <SectionShell className="mx-auto mt-12 max-w-3xl rounded-xl border border-primary-100 bg-white px-6 py-5 text-center shadow-sm" delayMs={180}>
            <p className="text-base font-medium leading-relaxed text-gray-700">
              {hardwoodProcess.trustLine}
            </p>
          </SectionShell>
        </div>
      </section>

      {/* 4 — Transformation */}
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{hardwoodTransform.title}</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
              {hardwoodTransform.body}
            </p>
          </SectionShell>
        </div>
      </section>

      {/* 5 — Mid-page CTA */}
      <section className="bg-primary py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{hardwoodMidCta.title}</h2>
            <ul className="mx-auto mt-8 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {hardwoodMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {hardwoodMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>

      {/* 6 — Comparison */}
      <section className="border-t border-gray-100 bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">
              {hardwoodComparison.title}
            </h2>
            <p className="mt-3 text-lg text-gray-600">{hardwoodComparison.subtitle}</p>
          </SectionShell>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            <SectionShell
              delayMs={60}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
            >
              <h3 className="text-xl font-bold text-primary">{hardwoodComparison.solid.title}</h3>
              <ul className="mt-6 space-y-3 text-gray-700">
                {hardwoodComparison.solid.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary-600" aria-hidden>
                      •
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-primary-600">
                Best for
              </p>
              <ul className="mt-2 space-y-1 text-sm text-gray-600">
                {hardwoodComparison.solid.bestFor.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-6 rounded-lg bg-amber-50/80 px-3 py-2 text-sm text-amber-950/90">
                <span className="font-semibold">Consideration: </span>
                {hardwoodComparison.solid.consideration}
              </p>
            </SectionShell>

            <SectionShell
              delayMs={120}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
            >
              <h3 className="text-xl font-bold text-primary">{hardwoodComparison.engineered.title}</h3>
              <ul className="mt-6 space-y-3 text-gray-700">
                {hardwoodComparison.engineered.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary-600" aria-hidden>
                      •
                    </span>
                    {p}
                  </li>
                ))}
                <li className="flex gap-2">
                  <span className="text-primary-600" aria-hidden>
                    •
                  </span>
                  {hardwoodComparison.engineered.extra}
                </li>
              </ul>
              <p className="mt-8 rounded-lg bg-amber-50/80 px-3 py-2 text-sm text-amber-950/90">
                <span className="font-semibold">Consideration: </span>
                {hardwoodComparison.engineered.consideration}
              </p>
            </SectionShell>
          </div>
        </div>
      </section>

      {/* 7 — Decision helper */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
              {hardwoodDecision.title}
            </h2>
            <ul className="mt-10 space-y-6">
              {hardwoodDecision.bullets.map((item) => (
                <li
                  key={item.label}
                  className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50/60 p-5"
                >
                  <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <div>
                    <span className="font-semibold text-primary">{item.label}</span>
                    <span className="text-gray-700"> {item.line}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center text-base font-medium text-gray-700 sm:text-lg">
              {hardwoodDecision.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      {/* 8 — Trust */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
              {hardwoodTrust.title}
            </h2>
            <ul className="mt-10 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {hardwoodTrust.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-gray-700 sm:text-lg">
              {hardwoodTrust.closing}
            </p>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
