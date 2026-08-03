import {
  Gem,
  Shield,
  TrendingUp,
  Palette,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react'
import {
  ImAngularCard,
  ImCheckList,
  ImHeading,
  ImHeroActions,
  ImIconBadge,
  ImMidCtaBand,
  ImProcessSteps,
  ImReveal,
  ImSection,
  InternalPageHero,
} from '@/components/marketing/InternalMarketingUI'
import {
  hardwoodComparison,
  hardwoodDecision,
  hardwoodHero,
  hardwoodMidCta,
  hardwoodProcess,
  hardwoodTransform,
  hardwoodTrust,
  hardwoodValueProps,
} from '@/data/hardwoodInstallationMarketing'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

const valueIcons = [Gem, Shield, TrendingUp, Palette, LayoutGrid]

/**
 * Hardwood Installation — prototype of the new internal marketing visual pattern.
 */
export function HardwoodInstallationMarketingSections() {
  const h = hardwoodHero

  return (
    <>
      <InternalPageHero
        imageSrc="/assets/project1.jpg"
        imageAlt="Hardwood floor installation — Summit Flooring Denver"
        kicker={h.kicker}
        headline={h.headline}
      >
        <p className="text-xl font-medium text-white/95">{h.subheadline}</p>
        <p>{h.supporting}</p>
        <p className="text-white/70">{h.tertiary}</p>
        <ImHeroActions
          primaryLabel="Get Free Estimate"
          secondaryLabel="Speak With a Specialist"
          secondaryHref={SITE_PHONE_TEL}
        />
      </InternalPageHero>

      <ImSection>
        <ImHeading label="Why hardwood" title={hardwoodValueProps.title} intro={hardwoodValueProps.hook} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hardwoodValueProps.bullets.map((item, i) => {
            const Icon = valueIcons[i] ?? LayoutGrid
            return (
              <ImAngularCard key={item.title} delayMs={50 + i * 45}>
                <ImIconBadge>
                  <Icon className="h-5 w-5" aria-hidden />
                </ImIconBadge>
                <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-light">{item.line}</p>
              </ImAngularCard>
            )
          })}
        </div>
        <ImReveal className="mx-auto mt-12 max-w-3xl border-l-2 border-secondary pl-5">
          <p className="text-base font-medium leading-relaxed text-primary sm:text-lg">
            {hardwoodValueProps.closing}
          </p>
        </ImReveal>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading label="Process" title={hardwoodProcess.title} intro={hardwoodProcess.intro} />
        <ImProcessSteps steps={hardwoodProcess.steps} />
        <ImReveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-base font-medium text-primary/80">{hardwoodProcess.trustLine}</p>
        </ImReveal>
      </ImSection>

      <ImSection>
        <div className="mx-auto max-w-3xl text-center">
          <ImHeading title={hardwoodTransform.title} className="mx-auto" />
          <ImReveal>
            <p className="mt-6 text-lg leading-relaxed text-text-light">{hardwoodTransform.body}</p>
          </ImReveal>
        </div>
      </ImSection>

      <ImMidCtaBand
        title={hardwoodMidCta.title}
        items={hardwoodMidCta.bullets}
        ctaLabel={hardwoodMidCta.cta}
      />

      <ImSection tone="warm">
        <ImHeading
          label="Compare"
          title={hardwoodComparison.title}
          intro={hardwoodComparison.subtitle}
          className="mx-auto text-center sm:mx-0 sm:text-left"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImAngularCard delayMs={60}>
            <h3 className="text-xl font-bold text-primary">{hardwoodComparison.solid.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {hardwoodComparison.solid.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-secondary">Best for</p>
            <ul className="mt-2 space-y-1 text-sm text-text-light">
              {hardwoodComparison.solid.bestFor.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-5 border border-secondary/30 bg-secondary-50 px-3 py-2 text-sm text-primary/90">
              <span className="font-semibold">Consideration: </span>
              {hardwoodComparison.solid.consideration}
            </p>
          </ImAngularCard>
          <ImAngularCard delayMs={110}>
            <h3 className="text-xl font-bold text-primary">{hardwoodComparison.engineered.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-gray-700">
              {hardwoodComparison.engineered.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-secondary">▸</span>
                  {p}
                </li>
              ))}
              <li className="flex gap-2">
                <span className="text-secondary">▸</span>
                {hardwoodComparison.engineered.extra}
              </li>
            </ul>
            <p className="mt-5 border border-secondary/30 bg-secondary-50 px-3 py-2 text-sm text-primary/90">
              <span className="font-semibold">Consideration: </span>
              {hardwoodComparison.engineered.consideration}
            </p>
          </ImAngularCard>
        </div>
      </ImSection>

      <ImSection>
        <ImHeading title={hardwoodDecision.title} className="mx-auto text-center" />
        <ul className="mx-auto mt-10 max-w-3xl space-y-4">
          {hardwoodDecision.bullets.map((item, i) => (
            <ImReveal key={item.label} delayMs={40 + i * 40}>
              <li
                className="flex gap-4 border border-primary/10 bg-secondary-50/60 p-5"
                style={{
                  clipPath:
                    'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
                }}
              >
                <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                <div>
                  <span className="font-bold text-primary">{item.label}</span>
                  <span className="text-text-light"> {item.line}</span>
                </div>
              </li>
            </ImReveal>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-2xl text-center text-base font-medium text-primary/80">
          {hardwoodDecision.closing}
        </p>
      </ImSection>

      <ImSection tone="warm">
        <ImHeading title={hardwoodTrust.title} className="mx-auto text-center sm:mx-0 sm:text-left" />
        <ImReveal className="mx-auto mt-8 max-w-3xl border border-primary/10 bg-white p-8 sm:mx-0">
          <ImCheckList items={hardwoodTrust.checks} />
        </ImReveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-text-light sm:mx-0 sm:text-left sm:text-lg">
          {hardwoodTrust.closing}
        </p>
      </ImSection>
    </>
  )
}
