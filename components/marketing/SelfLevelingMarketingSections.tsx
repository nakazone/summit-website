import {
  ImAngularCard,
  ImCheckList,
  ImHeading,
  ImIconBadge,
  ImMidCtaBand,
  ImReveal,
  ImSection,
} from '@/components/marketing/InternalMarketingUI'
import {
  selfLevelingMidCta,
  selfLevelingPerfectBase,
  selfLevelingProcessIntro,
  selfLevelingProcessSteps,
  selfLevelingSubfloorRuin,
  selfLevelingWhyEssential,
  selfLevelingWhyMatters,
} from '@/data/selfLevelingMarketing'

const calloutClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function SelfLevelingMarketingSections() {
  return (
    <>
      <ImSection>
        <ImHeading
          label="Why it's essential"
          title={selfLevelingWhyEssential.title}
          intro={selfLevelingWhyEssential.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={selfLevelingWhyEssential.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {selfLevelingWhyEssential.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="The perfect base"
          title={selfLevelingPerfectBase.title}
          intro={selfLevelingPerfectBase.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-white p-8 sm:mx-0">
          <ImCheckList items={selfLevelingPerfectBase.materials} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {selfLevelingPerfectBase.closing}
        </p>
      </ImSection>

      <ImSection>
        <ImHeading label="Process" title={selfLevelingProcessIntro.title} intro={selfLevelingProcessIntro.intro} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {selfLevelingProcessSteps.map((step, i) => (
            <ImAngularCard key={step.step} delayMs={60 + i * 45}>
              <ImIconBadge>
                <span className="text-base font-bold">{step.step}</span>
              </ImIconBadge>
              <h3 className="text-lg font-bold text-primary">{step.title}</h3>
              {'intro' in step && step.intro && <p className="mt-3 text-text-light">{step.intro}</p>}
              {'paragraphs' in step &&
                step.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-text-light">
                    {p}
                  </p>
                ))}
              {'bullets' in step && step.bullets && (
                <ul className="mt-4 space-y-2 text-text-light">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-secondary" aria-hidden>
                        ▸
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {'closing' in step && step.closing && (
                <p className="mt-4 leading-relaxed text-text-light">{step.closing}</p>
              )}
              {'tagline' in step && step.tagline && (
                <p className="mt-4 font-semibold text-secondary-800">{step.tagline}</p>
              )}
            </ImAngularCard>
          ))}
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Why this matters"
          title={selfLevelingWhyMatters.title}
          intro={selfLevelingWhyMatters.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <div
            className="border border-secondary/30 bg-amber-50/70 p-6 sm:p-8"
            style={{ clipPath: calloutClip }}
          >
            <ul className="space-y-2">
              {selfLevelingWhyMatters.problems.map((line) => (
                <li key={line} className="flex gap-2 text-amber-950/95">
                  <span className="font-semibold text-amber-800" aria-hidden>
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {selfLevelingWhyMatters.closing}
        </p>
      </ImSection>

      <ImSection>
        <div className="mx-auto max-w-3xl text-center">
          <ImHeading title={selfLevelingSubfloorRuin.title} className="mx-auto" />
          <ImReveal className="mt-6 space-y-4 text-lg leading-relaxed text-text-light">
            {selfLevelingSubfloorRuin.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </ImReveal>
        </div>
      </ImSection>

      <ImMidCtaBand
        title={selfLevelingMidCta.title}
        body={selfLevelingMidCta.intro}
        items={selfLevelingMidCta.bullets}
        ctaLabel={selfLevelingMidCta.cta}
        note={selfLevelingMidCta.closing}
      />
    </>
  )
}
