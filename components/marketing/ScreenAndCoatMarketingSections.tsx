import {
  ImCheckList,
  ImHeading,
  ImMidCtaBand,
  ImReveal,
  ImSection,
} from '@/components/marketing/InternalMarketingUI'
import {
  screenAndCoatMidCta,
  screenAndCoatNotAllFloors,
  screenAndCoatTiming,
  screenAndCoatWhatIs,
  screenAndCoatWhenFullRefinish,
  screenAndCoatWhenRight,
  screenAndCoatWhyChoose,
} from '@/data/screenAndCoatMarketing'

const calloutClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function ScreenAndCoatMarketingSections() {
  return (
    <>
      <ImSection>
        <ImHeading
          label="What it is"
          title={screenAndCoatWhatIs.title}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light sm:mx-0">
          {screenAndCoatWhatIs.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ImReveal>
        <ImReveal className="mx-auto mt-8 max-w-3xl border-l-2 border-secondary bg-secondary-50/60 px-6 py-5 sm:mx-0">
          <p className="text-sm font-semibold uppercase tracking-wide text-secondary-800">
            {screenAndCoatWhatIs.resultLabel}
          </p>
          <p className="mt-2 text-lg font-medium text-primary">{screenAndCoatWhatIs.result}</p>
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="When it's right"
          title={screenAndCoatWhenRight.title}
          intro={screenAndCoatWhenRight.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-white p-8 sm:mx-0">
          <ImCheckList items={screenAndCoatWhenRight.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {screenAndCoatWhenRight.closing}
        </p>
      </ImSection>

      <ImSection>
        <ImHeading
          label="When you need more"
          title={screenAndCoatWhenFullRefinish.title}
          intro={screenAndCoatWhenFullRefinish.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={screenAndCoatWhenFullRefinish.limits} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {screenAndCoatWhenFullRefinish.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Compatibility"
          title={screenAndCoatNotAllFloors.title}
          intro={screenAndCoatNotAllFloors.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <p className="font-medium text-primary">{screenAndCoatNotAllFloors.incompatibleIntro}</p>
          <div
            className="mt-4 border border-secondary/30 bg-amber-50/70 p-6 sm:p-8"
            style={{ clipPath: calloutClip }}
          >
            <ul className="space-y-2">
              {screenAndCoatNotAllFloors.incompatibleProducts.map((line) => (
                <li key={line} className="flex gap-2 text-amber-950/95">
                  <span className="font-semibold text-amber-800" aria-hidden>
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-text-light">{screenAndCoatNotAllFloors.warning}</p>
          <p className="mt-4 text-base font-medium text-primary sm:text-lg">
            {screenAndCoatNotAllFloors.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading
          label="Timing"
          title={screenAndCoatTiming.title}
          intro={screenAndCoatTiming.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={screenAndCoatTiming.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {screenAndCoatTiming.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={screenAndCoatWhyChoose.title} className="mx-auto text-center" />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-white p-8">
          <ImCheckList items={screenAndCoatWhyChoose.checks} />
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={screenAndCoatMidCta.title}
        body={`${screenAndCoatMidCta.lead} ${screenAndCoatMidCta.intro}`}
        items={screenAndCoatMidCta.bullets}
        ctaLabel={screenAndCoatMidCta.cta}
        note={screenAndCoatMidCta.closing}
      />
    </>
  )
}
