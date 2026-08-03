import { Lightbulb } from 'lucide-react'
import {
  ImAngularCard,
  ImCheckList,
  ImHeading,
  ImMidCtaBand,
  ImReveal,
  ImSection,
} from '@/components/marketing/InternalMarketingUI'
import {
  waterDamageApproach,
  waterDamageHardwoodRepair,
  waterDamageMidCta,
  waterDamageVinyl,
} from '@/data/waterDamageMarketing'

const calloutClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function WaterDamageMarketingSections() {
  const { sectionTitle, siteFinished, preFinished } = waterDamageHardwoodRepair

  return (
    <>
      <ImSection>
        <ImHeading label="Hardwood repair" title={sectionTitle} />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <ImAngularCard delayMs={60}>
            <h3 className="text-xl font-bold text-primary">{siteFinished.title}</h3>
            <div className="mt-4 space-y-4 text-text-light">
              {siteFinished.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div
              className="mt-8 border border-secondary/30 bg-amber-50/70 p-5"
              style={{ clipPath: calloutClip }}
            >
              <div className="mb-3 flex items-center gap-2 text-amber-950">
                <Lightbulb className="h-5 w-5 shrink-0" aria-hidden />
                <p className="text-sm font-semibold uppercase tracking-wide">{siteFinished.bonusTitle}</p>
              </div>
              <p className="text-sm text-amber-950/90">{siteFinished.bonusIntro}</p>
              <ul className="mt-3 space-y-2 text-sm text-amber-950/90">
                {siteFinished.bonusBullets.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-secondary" aria-hidden>
                      ▸
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ImAngularCard>

          <ImAngularCard delayMs={120}>
            <h3 className="text-xl font-bold text-primary">{preFinished.title}</h3>
            <div className="mt-4 space-y-4 text-text-light">
              {preFinished.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-4 space-y-2 text-text-light">
              {preFinished.bullets.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-secondary" aria-hidden>
                    ▸
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-4 text-text-light">
              {preFinished.afterBullets.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </ImAngularCard>
        </div>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading
          label="Vinyl & laminate"
          title={waterDamageVinyl.title}
          intro={waterDamageVinyl.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-white p-8 sm:mx-0">
          <ImCheckList items={waterDamageVinyl.bullets} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base font-medium leading-relaxed text-primary/80 sm:mx-0 sm:text-left sm:text-lg">
          {waterDamageVinyl.closing}
        </p>
      </ImSection>

      <ImSection>
        <ImHeading
          label="Our approach"
          title={waterDamageApproach.title}
          intro={waterDamageApproach.intro}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <ImReveal className="mx-auto mt-10 max-w-3xl border border-primary/10 bg-secondary-50/60 p-8 sm:mx-0">
          <ImCheckList items={waterDamageApproach.checks} />
        </ImReveal>
      </ImSection>

      <ImMidCtaBand
        title={waterDamageMidCta.title}
        body={`${waterDamageMidCta.lead} ${waterDamageMidCta.intro}`}
        items={waterDamageMidCta.bullets}
        ctaLabel={waterDamageMidCta.cta}
        note={waterDamageMidCta.closing}
      />
    </>
  )
}
