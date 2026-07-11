import type { ReactNode } from 'react'
import { CheckCircle2, Lightbulb } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  waterDamageApproach,
  waterDamageHardwoodRepair,
  waterDamageMidCta,
  waterDamageVinyl,
} from '@/data/waterDamageMarketing'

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

export function WaterDamageMarketingSections() {
  const { sectionTitle, siteFinished, preFinished } = waterDamageHardwoodRepair

  return (
    <>
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{sectionTitle}</h2>
          </SectionShell>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            <SectionShell
              delayMs={60}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
            >
              <h3 className="text-xl font-bold text-primary">{siteFinished.title}</h3>
              <div className="mt-4 space-y-4 text-gray-700">
                {siteFinished.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-amber-200/80 bg-amber-50/80 p-5">
                <div className="mb-3 flex items-center gap-2 text-amber-950">
                  <Lightbulb className="h-5 w-5 shrink-0" aria-hidden />
                  <p className="text-sm font-semibold uppercase tracking-wide">{siteFinished.bonusTitle}</p>
                </div>
                <p className="text-sm text-amber-950/90">{siteFinished.bonusIntro}</p>
                <ul className="mt-3 space-y-2 text-sm text-amber-950/90">
                  {siteFinished.bonusBullets.map((line) => (
                    <li key={line} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionShell>

            <SectionShell
              delayMs={120}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
            >
              <h3 className="text-xl font-bold text-primary">{preFinished.title}</h3>
              <div className="mt-4 space-y-4 text-gray-700">
                {preFinished.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <ul className="mt-4 space-y-3 text-gray-700">
                {preFinished.bullets.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary-600" aria-hidden>
                      •
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-4 text-gray-700">
                {preFinished.afterBullets.map((p) => (
                  <p key={p} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </SectionShell>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">{waterDamageVinyl.title}</h2>
            <p className="mt-4 text-center text-lg leading-relaxed text-gray-600 sm:text-left">
              {waterDamageVinyl.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {waterDamageVinyl.bullets.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed text-gray-800">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-base font-medium leading-relaxed text-gray-700 sm:text-lg">
              {waterDamageVinyl.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">{waterDamageApproach.title}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-gray-600">
              {waterDamageApproach.intro}
            </p>
            <ul className="mt-10 space-y-4 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 shadow-sm">
              {waterDamageApproach.checks.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{waterDamageMidCta.title}</h2>
            <p className="mt-6 text-lg text-primary-100">{waterDamageMidCta.lead}</p>
            <p className="mt-6 text-base text-primary-100 sm:text-lg">{waterDamageMidCta.intro}</p>
            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {waterDamageMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-medium text-white sm:text-lg">{waterDamageMidCta.closing}</p>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {waterDamageMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
