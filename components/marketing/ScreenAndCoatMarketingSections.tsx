import type { ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  screenAndCoatMidCta,
  screenAndCoatNotAllFloors,
  screenAndCoatTiming,
  screenAndCoatWhatIs,
  screenAndCoatWhenFullRefinish,
  screenAndCoatWhenRight,
  screenAndCoatWhyChoose,
} from '@/data/screenAndCoatMarketing'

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

export function ScreenAndCoatMarketingSections() {
  return (
    <>
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {screenAndCoatWhatIs.title}
            </h2>
            <div className="mt-6 space-y-4 text-gray-700">
              {screenAndCoatWhatIs.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-primary-100 bg-white px-6 py-5 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                {screenAndCoatWhatIs.resultLabel}
              </p>
              <p className="mt-2 text-lg font-medium text-gray-800">{screenAndCoatWhatIs.result}</p>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={60}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {screenAndCoatWhenRight.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg text-gray-600 sm:text-left sm:mx-0">
              {screenAndCoatWhenRight.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {screenAndCoatWhenRight.bullets.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed text-gray-800">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-medium text-gray-700 sm:text-left sm:text-lg">
              {screenAndCoatWhenRight.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={80}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {screenAndCoatWhenFullRefinish.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg leading-relaxed text-gray-700 sm:text-left sm:mx-0">
              {screenAndCoatWhenFullRefinish.intro}
            </p>
            <ul className="mt-6 space-y-3 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 text-gray-800 shadow-sm">
              {screenAndCoatWhenFullRefinish.limits.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-primary-600" aria-hidden>
                    •
                  </span>
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base leading-relaxed text-gray-700 sm:text-left sm:text-lg">
              {screenAndCoatWhenFullRefinish.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={100}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {screenAndCoatNotAllFloors.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg leading-relaxed text-gray-700 sm:text-left sm:mx-0">
              {screenAndCoatNotAllFloors.intro}
            </p>
            <p className="mx-auto mt-6 text-center font-medium text-gray-800 sm:text-left sm:mx-0">
              {screenAndCoatNotAllFloors.incompatibleIntro}
            </p>
            <ul className="mt-4 space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/80 p-6 sm:p-8">
              {screenAndCoatNotAllFloors.incompatibleProducts.map((line) => (
                <li key={line} className="flex gap-2 text-amber-950/95">
                  <span className="font-semibold text-amber-800" aria-hidden>
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 text-center text-gray-700 sm:text-left">{screenAndCoatNotAllFloors.warning}</p>
            <p className="mx-auto mt-4 text-center text-base font-medium text-gray-800 sm:text-left sm:text-lg">
              {screenAndCoatNotAllFloors.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={120}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {screenAndCoatTiming.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg font-medium text-gray-800 sm:text-left sm:mx-0">
              {screenAndCoatTiming.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {screenAndCoatTiming.bullets.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed text-gray-800">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base leading-relaxed text-gray-700 sm:text-left sm:text-lg">
              {screenAndCoatTiming.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={140}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
              {screenAndCoatWhyChoose.title}
            </h2>
            <ul className="mt-10 space-y-4 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {screenAndCoatWhyChoose.checks.map((line) => (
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
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{screenAndCoatMidCta.title}</h2>
            <p className="mt-6 text-lg text-primary-100">{screenAndCoatMidCta.lead}</p>
            <p className="mt-6 text-base text-primary-100 sm:text-lg">{screenAndCoatMidCta.intro}</p>
            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {screenAndCoatMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-medium text-white sm:text-lg">{screenAndCoatMidCta.closing}</p>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {screenAndCoatMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
