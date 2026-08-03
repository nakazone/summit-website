import { CheckCircle2 } from 'lucide-react'
import {
  ImCheckList,
  ImHeading,
  ImMidCtaBand,
  ImReveal,
  ImSection,
} from '@/components/marketing/InternalMarketingUI'
import {
  extendLaceIn,
  extendMidCta,
  extendRefinishing,
  extendSeamlessTransformation,
  extendUpgrade,
  extendWhyChoose,
} from '@/data/extendExistingHardwoodMarketing'

const calloutClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function ExtendExistingHardwoodMarketingSections() {
  return (
    <>
      <ImSection>
        <ImHeading
          label="Seamless match"
          title={extendSeamlessTransformation.title}
          intro={extendSeamlessTransformation.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={extendSeamlessTransformation.matchPoints} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {extendSeamlessTransformation.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Lace-in method"
          title={extendLaceIn.title}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-text-light sm:mx-0">
          {extendLaceIn.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ImReveal>
        <ImReveal className="mx-auto mt-8 max-w-3xl border-l-2 border-secondary bg-white px-6 py-5 sm:mx-0">
          <p className="text-sm font-semibold uppercase tracking-wide text-secondary-800">
            {extendLaceIn.resultLabel}
          </p>
          <p className="mt-2 text-lg font-medium text-primary">{extendLaceIn.result}</p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading
          label="Refinishing"
          title={extendRefinishing.title}
          intro={extendRefinishing.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={extendRefinishing.options} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {extendRefinishing.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Upgrade while you extend"
          title={extendUpgrade.title}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-8 max-w-3xl sm:mx-0">
          <div
            className="border border-secondary/30 bg-amber-50/70 p-6 sm:p-8"
            style={{ clipPath: calloutClip }}
          >
            <p className="leading-relaxed text-amber-950/90">{extendUpgrade.intro}</p>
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
        </ImReveal>
      </ImSection>

      <ImSection>
        <ImHeading title={extendWhyChoose.title} className="mx-auto text-center" />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8">
          <ImCheckList items={extendWhyChoose.checks} />
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={extendMidCta.title}
        body={`${extendMidCta.lead} ${extendMidCta.intro}`}
        items={extendMidCta.bullets}
        ctaLabel={extendMidCta.cta}
        note={extendMidCta.closing}
      />
    </>
  )
}
