import { CheckCircle2, Lightbulb } from 'lucide-react'
import {
  ImAngularCard,
  ImCheckList,
  ImHeading,
  ImMidCtaBand,
  ImReveal,
  ImSection,
} from '@/components/marketing/InternalMarketingUI'
import {
  customStairsDesignedToMatch,
  customStairsMidCta,
  customStairsSolutions,
  customStairsUpgradeMore,
  customStairsWhyUpgrade,
} from '@/data/customStairsMarketing'

const calloutClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function CustomStairsMarketingSections() {
  return (
    <>
      <ImSection>
        <ImHeading
          label="Why upgrade"
          title={customStairsWhyUpgrade.title}
          intro={customStairsWhyUpgrade.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={customStairsWhyUpgrade.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {customStairsWhyUpgrade.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Options"
          title={customStairsSolutions.sectionTitle}
          intro={customStairsSolutions.intro}
        />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {customStairsSolutions.options.map((opt, i) => (
            <ImAngularCard key={opt.title} delayMs={60 + i * 50}>
              <div className="flex h-full flex-col">
                <h3 className="text-xl font-bold text-primary">{opt.title}</h3>
                <p className="mt-1 text-sm font-semibold text-secondary-800">{opt.subtitle}</p>
                <p className="mt-4 text-text-light">{opt.intro}</p>
                <ul className="mt-4 space-y-2 text-text-light">
                  {opt.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="text-secondary" aria-hidden>
                        ▸
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-text-light">{opt.closing}</p>
                <div
                  className="mt-6 border border-secondary/30 bg-amber-50/70 p-4"
                  style={{ clipPath: calloutClip }}
                >
                  <div className="flex items-start gap-2 text-amber-950">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide">Best for</p>
                      <p className="mt-1 text-sm text-amber-950/95">{opt.bestFor}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ImAngularCard>
          ))}
        </div>
      </ImSection>

      <ImSection>
        <ImHeading
          label="Designed to match"
          title={customStairsDesignedToMatch.title}
          intro={customStairsDesignedToMatch.lead}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <p className="mx-auto mt-2 max-w-3xl text-center text-text-light sm:mx-0 sm:text-left">
          {customStairsDesignedToMatch.intro}
        </p>
        <ImReveal className="mx-auto mt-8 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={customStairsDesignedToMatch.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-semibold text-primary sm:mx-0 sm:text-left sm:text-lg">
          {customStairsDesignedToMatch.result}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          title={customStairsUpgradeMore.title}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <div
            className="border border-secondary/30 bg-amber-50/70 p-6 sm:p-8"
            style={{ clipPath: calloutClip }}
          >
            <p className="leading-relaxed text-amber-950/90">{customStairsUpgradeMore.intro}</p>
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
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={customStairsMidCta.title}
        body={customStairsMidCta.intro}
        items={customStairsMidCta.bullets}
        ctaLabel={customStairsMidCta.cta}
        note={customStairsMidCta.closing}
      />
    </>
  )
}
