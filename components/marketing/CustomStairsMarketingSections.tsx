import type { ReactNode } from 'react'
import { CheckCircle2, Lightbulb } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  customStairsDesignedToMatch,
  customStairsMidCta,
  customStairsSolutions,
  customStairsUpgradeMore,
  customStairsWhyUpgrade,
} from '@/data/customStairsMarketing'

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

export function CustomStairsMarketingSections() {
  return (
    <>
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {customStairsWhyUpgrade.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg text-gray-700 sm:text-left sm:mx-0">
              {customStairsWhyUpgrade.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {customStairsWhyUpgrade.bullets.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed text-gray-800">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-medium text-gray-800 sm:text-left sm:text-lg">
              {customStairsWhyUpgrade.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left" delayMs={60}>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{customStairsSolutions.sectionTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{customStairsSolutions.intro}</p>
          </SectionShell>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
            {customStairsSolutions.options.map((opt, i) => (
              <SectionShell
                key={opt.title}
                delayMs={80 + i * 50}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
              >
                <h3 className="text-xl font-bold text-primary">{opt.title}</h3>
                <p className="mt-1 text-sm font-semibold text-primary-600">{opt.subtitle}</p>
                <p className="mt-4 text-gray-700">{opt.intro}</p>
                <ul className="mt-4 space-y-2 text-gray-700">
                  {opt.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="text-primary-600" aria-hidden>
                        •
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">{opt.closing}</p>
                <div className="mt-6 rounded-xl border border-amber-200/80 bg-amber-50/80 p-4">
                  <div className="flex items-start gap-2 text-amber-950">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide">Best for</p>
                      <p className="mt-1 text-sm text-amber-950/95">{opt.bestFor}</p>
                    </div>
                  </div>
                </div>
              </SectionShell>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={120}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {customStairsDesignedToMatch.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg font-medium text-gray-800 sm:text-left sm:mx-0">
              {customStairsDesignedToMatch.lead}
            </p>
            <p className="mx-auto mt-4 text-center text-gray-700 sm:text-left sm:mx-0">{customStairsDesignedToMatch.intro}</p>
            <ul className="mt-6 space-y-3 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 shadow-sm">
              {customStairsDesignedToMatch.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-semibold text-primary sm:text-left sm:text-lg">
              {customStairsDesignedToMatch.result}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={160}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {customStairsUpgradeMore.title}
            </h2>
            <div className="mt-8 rounded-xl border border-amber-200/80 bg-amber-50/80 p-6 sm:p-8">
              <p className="text-gray-800 leading-relaxed">{customStairsUpgradeMore.intro}</p>
              <ul className="mt-4 space-y-2">
                {customStairsUpgradeMore.bullets.map((line) => (
                  <li key={line} className="flex gap-2 text-sm text-amber-950/95 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-base font-semibold text-amber-950 sm:text-left">
                {customStairsUpgradeMore.closing}
              </p>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{customStairsMidCta.title}</h2>
            <p className="mt-6 text-base text-primary-100 sm:text-lg">{customStairsMidCta.intro}</p>
            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {customStairsMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-medium text-white sm:text-lg">{customStairsMidCta.closing}</p>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {customStairsMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
