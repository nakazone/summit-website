import { Check } from 'lucide-react'
import { woodGrades } from '@/data/woodGrades'
import { WoodGradeCoverImage } from '@/components/site-finished/WoodGradeCoverImage'

export function WoodGradesSection() {
  return (
    <section className="bg-white py-10 font-sans lg:py-14" aria-labelledby="wood-grades-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 id="wood-grades-heading" className="text-center text-2xl font-bold tracking-tight text-primary sm:text-3xl">
          Understanding Wood Grades
        </h3>
        <p className="mx-auto mt-3 max-w-3xl text-center text-lg text-text-light">
          Grading describes the visual character of the wood — not its quality. The right grade depends on your
          style, not your budget.
        </p>
        <p className="mt-2 text-center text-sm text-text-muted">* Grades may vary by species.</p>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:gap-4 lg:items-stretch">
          {woodGrades.map((g) => (
            <article
              key={g.id}
              className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-primary-100 bg-bg-light/60 shadow-sm"
            >
              {g.id === 'number-1-common' ? (
                <span className="absolute right-3 top-3 z-10 rounded-full border border-secondary-200 bg-secondary px-2.5 py-1 text-xs font-semibold text-text-dark shadow-sm">
                  Most Popular
                </span>
              ) : null}
              <WoodGradeCoverImage src={g.imageSrc} alt={g.name} label={g.name} />
              <div className="flex flex-1 flex-col p-5">
                <h4 className="text-lg font-bold text-primary">{g.name}</h4>
                <p className="mt-1 text-sm italic text-text-muted">{g.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-light">{g.description}</p>
                <ul className="mt-4 flex flex-1 flex-col gap-2.5 text-sm text-text-dark">
                  {g.characteristics.map((c) => (
                    <li key={c} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-0.5 border-t border-primary-100 pt-4" aria-label="Relative price indicator">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`text-lg font-bold ${n <= g.priceIndicator ? 'text-primary' : 'text-primary-200'}`}
                    >
                      $
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-text-muted">
            Visual tone scale
          </p>
          <div className="mx-auto max-w-4xl px-2 sm:px-4">
            <div className="flex justify-between text-[10px] font-medium text-text-muted sm:text-xs">
              <span>Most Uniform</span>
              <span>Most Character</span>
            </div>
            <div className="relative mt-1">
              <div className="h-3 w-full rounded-full bg-gradient-to-r from-primary-100 via-secondary-200 to-primary-700/80 ring-1 ring-primary-100" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1 text-center text-[10px] font-semibold text-text-dark sm:text-xs">
              <span>Select &amp; Better</span>
              <span>Euro Character</span>
              <span>#1 Common</span>
              <span>#2 Common</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
