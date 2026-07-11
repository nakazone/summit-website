import type { ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CTA } from '@/components/ui/CTA'
import {
  extendLaceIn,
  extendMidCta,
  extendRefinishing,
  extendSeamlessTransformation,
  extendUpgrade,
  extendWhyChoose,
} from '@/data/extendExistingHardwoodMarketing'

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

export function ExtendExistingHardwoodMarketingSections() {
  return (
    <>
      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {extendSeamlessTransformation.title}
            </h2>
            <p className="mx-auto mt-6 max-w-none text-lg leading-relaxed text-gray-600 sm:mx-0">
              {extendSeamlessTransformation.intro}
            </p>
            <ul className="mt-8 space-y-3 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 shadow-sm">
              {extendSeamlessTransformation.matchPoints.map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-medium leading-relaxed text-gray-700 sm:text-left sm:text-lg">
              {extendSeamlessTransformation.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={60}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {extendLaceIn.title}
            </h2>
            <div className="mt-6 space-y-4 text-gray-700">
              {extendLaceIn.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-primary-100 bg-white px-6 py-5 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                {extendLaceIn.resultLabel}
              </p>
              <p className="mt-2 text-lg font-medium text-gray-800">{extendLaceIn.result}</p>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={80}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {extendRefinishing.title}
            </h2>
            <p className="mx-auto mt-6 text-center text-lg leading-relaxed text-gray-600 sm:text-left sm:mx-0">
              {extendRefinishing.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {extendRefinishing.options.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                  <span className="leading-relaxed text-gray-800">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 text-center text-base font-medium leading-relaxed text-gray-700 sm:text-left sm:text-lg">
              {extendRefinishing.closing}
            </p>
          </SectionShell>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={100}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl sm:text-left">
              {extendUpgrade.title}
            </h2>
            <div className="mt-8 rounded-xl border border-amber-200/80 bg-amber-50/80 p-6 sm:p-8">
              <p className="text-gray-800 leading-relaxed">{extendUpgrade.intro}</p>
              <ul className="mt-4 space-y-2">
                {extendUpgrade.bullets.map((line) => (
                  <li key={line} className="flex gap-2 text-sm text-amber-950/95 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-base font-semibold text-amber-950 sm:text-left">
                {extendUpgrade.closing}
              </p>
            </div>
          </SectionShell>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionShell delayMs={120}>
            <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
              {extendWhyChoose.title}
            </h2>
            <ul className="mt-10 space-y-4 rounded-2xl border border-gray-200/90 bg-gray-50/60 p-8 shadow-sm">
              {extendWhyChoose.checks.map((line) => (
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
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{extendMidCta.title}</h2>
            <p className="mt-6 text-lg text-primary-100">{extendMidCta.lead}</p>
            <p className="mt-6 text-base text-primary-100 sm:text-lg">{extendMidCta.intro}</p>
            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-base text-primary-100 sm:text-lg">
              {extendMidCta.bullets.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-medium text-white sm:text-lg">{extendMidCta.closing}</p>
            <div className="mt-10">
              <CTA
                href="/free-estimate"
                variant="secondary"
                className="inline-flex text-lg px-10 py-4 font-semibold shadow-lg"
              >
                {extendMidCta.cta}
              </CTA>
            </div>
          </SectionShell>
        </div>
      </section>
    </>
  )
}
