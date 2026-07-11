import {
  parseExtendedDescription,
  nextHeadingSlug,
  type ExtendedSegment,
} from '@/lib/parseServiceExtendedCopy'

interface ServiceExtendedContentProps {
  extended: string
  eyebrow: string
}

export function ServiceExtendedContent({ extended, eyebrow }: ServiceExtendedContentProps) {
  const segments = parseExtendedDescription(extended)
  const used = new Map<string, number>()
  const idByIndex: string[] = segments.map((seg, idx) => {
    if (seg.kind === 'h3') {
      return nextHeadingSlug(seg.title, used)
    }
    return ''
  })

  const toc = segments
    .map((seg, idx) =>
      seg.kind === 'h3' ? { id: idByIndex[idx], title: seg.title } : null,
    )
    .filter((x): x is { id: string; title: string } => x !== null)

  return (
    <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50/80 to-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary-600 sm:text-left">
          {eyebrow}
        </p>

        <div className="flex flex-col gap-10 lg:flex-row-reverse lg:items-start lg:gap-12 xl:gap-16">
          {toc.length > 0 && (
            <nav
              aria-label="On this page"
              className="order-2 shrink-0 lg:order-none lg:sticky lg:top-28 lg:w-64 xl:w-72"
            >
              <div className="rounded-xl border border-gray-200/90 bg-white/95 px-4 py-4 shadow-sm ring-1 ring-black/[0.03] backdrop-blur-sm sm:px-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
                  On this page
                </p>
                <ul className="space-y-2 text-sm leading-snug">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-gray-600 transition-colors hover:text-primary"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          )}

          <div className="order-1 min-w-0 max-w-3xl flex-1 space-y-4 lg:order-none">
            {segments.map((seg, idx) => (
              <ExtendedBlock key={idx} segment={seg} headingId={idByIndex[idx]} isFirst={idx === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExtendedBlock({
  segment,
  headingId,
  isFirst,
}: {
  segment: ExtendedSegment
  headingId: string
  isFirst: boolean
}) {
  switch (segment.kind) {
    case 'h3':
      return (
        <div
          className={`scroll-mt-28 ${isFirst ? 'pt-0' : 'border-t border-gray-200/80 pt-10'}`}
        >
          <h3
            id={headingId || undefined}
            className="text-xl font-bold text-primary sm:text-2xl"
          >
            {segment.title}
          </h3>
          {segment.subtitle ? (
            <p className="mt-2 text-base font-medium text-primary-700/90 sm:text-lg">
              {segment.subtitle}
            </p>
          ) : null}
        </div>
      )
    case 'p':
      return (
        <p className="whitespace-pre-line text-base leading-relaxed text-gray-700 sm:text-[17px] sm:leading-[1.7]">
          {segment.text}
        </p>
      )
    case 'checks':
      return (
        <ul
          className="my-5 space-y-3 rounded-xl border border-gray-200/80 bg-white p-4 sm:p-5"
          role="list"
        >
          {segment.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-gray-700">
              <span className="font-bold text-primary-600" aria-hidden>
                ✔
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ul className="my-5 list-disc space-y-2 rounded-xl bg-primary-50/40 py-4 pl-9 pr-4 marker:text-primary-600 sm:pl-10">
          {segment.items.map((item, i) => (
            <li key={i} className="leading-relaxed text-gray-800">
              {item}
            </li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <aside className="my-6 rounded-r-lg border-l-4 border-secondary bg-gradient-to-r from-secondary-50/90 to-amber-50/30 px-4 py-4 text-gray-800 shadow-sm">
          <p className="text-base font-semibold leading-snug sm:text-lg">{segment.text}</p>
        </aside>
      )
    default:
      return null
  }
}
