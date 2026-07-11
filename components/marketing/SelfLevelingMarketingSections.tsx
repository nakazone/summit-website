import type { ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  selfLevelingMidCta,
  selfLevelingPerfectBase,
  selfLevelingProcessIntro,
  selfLevelingProcessSteps,
  selfLevelingSubfloorRuin,
  selfLevelingWhyEssential,
  selfLevelingWhyMatters,
} from '@/data/selfLevelingMarketing'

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

export function SelfLevelingMarketingSections() {
  return (
    <>
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {selfLevelingWhyEssential.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg leading-relaxed text-gray-700 sm:text-left sm:mx-0">
              {selfLevelingWhyEssential.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {selfLevelingWhyEssential.bullets.map((line) => (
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
              {selfLevelingWhyEssential.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={60}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {selfLevelingPerfectBase.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg text-gray-700 sm:text-left sm:mx-0">
              {selfLevelingPerfectBase.intro}
            </p>
            <ul className="mt-6 space-y-3 rounded-2xl border border-gray-200/90 bg-white p-8 shadow-sm">
              {selfLevelingPerfectBase.materials.map((line) => (
                <li key={line} className="flex gap-2 text-gray-800">
                  <span className="text-primary-600" aria-hidden>
                    •
                  </span>
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base leading-relaxed text-gray-700 sm:text-left sm:text-lg">
              {selfLevelingPerfectBase.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-3xl text-center sm:text-left" delayMs={80}>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">{selfLevelingProcessIntro.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{selfLevelingProcessIntro.intro}</p>
          </SectionShell>

          <div className="mx-auto mt-12 max-w-3xl space-y-10">
            {selfLevelingProcessSteps.map((step, i) => (
              <SectionShell
                key={step.step}
                delayMs={100 + i * 40}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ring-1 ring-black/[0.03]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow-md">
                    {step.step}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                    {'intro' in step && step.intro && (
                      <p className="mt-3 text-gray-700">{step.intro}</p>
                    )}
                    {'paragraphs' in step &&
                      step.paragraphs?.map((p) => (
                        <p key={p} className="mt-3 text-gray-700 leading-relaxed">
                          {p}
                        </p>
                      ))}
                    {'bullets' in step && step.bullets && (
                      <ul className="mt-4 space-y-2 text-gray-700">
                        {step.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-primary-600" aria-hidden>
                              •
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {'closing' in step && step.closing && (
                      <p className="mt-4 text-gray-700 leading-relaxed">{step.closing}</p>
                    )}
                    {'tagline' in step && step.tagline && (
                      <p className="mt-4 font-semibold text-primary-700">{step.tagline}</p>
                    )}
                  </div>
                </div>
              </SectionShell>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={200}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {selfLevelingWhyMatters.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg text-gray-700 sm:text-left sm:mx-0">
              {selfLevelingWhyMatters.intro}
            </p>
            <ul className="mt-6 space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/60 p-8">
              {selfLevelingWhyMatters.problems.map((line) => (
                <li key={line} className="flex gap-2 text-amber-950/95">
                  <span className="font-semibold text-amber-800" aria-hidden>
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-medium leading-relaxed text-gray-800 sm:text-left sm:text-lg">
              {selfLevelingWhyMatters.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={220}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {selfLevelingSubfloorRuin.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
              {selfLevelingSubfloorRuin.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="bg-primary py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionShell className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{selfLevelingMidCta.title}</h2>
            <p className="mt-6 text-base text-primary-100 sm:text-lg">{selfLevelingMidCta.intro}</p>
            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {selfLevelingMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-medium text-white sm:text-lg">{selfLevelingMidCta.closing}</p>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {selfLevelingMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
