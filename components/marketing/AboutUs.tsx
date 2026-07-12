import Image from 'next/image'
import { Award, MapPin, Users, Star } from 'lucide-react'

const highlights = [
  { icon: Award, value: '10+', label: 'Years of Experience' },
  { icon: MapPin, value: 'Denver Metro', label: 'Service Area' },
  { icon: Users, value: '500+', label: 'Happy Customers' },
  { icon: Star, value: '5-Star', label: 'Rated on Google' },
]

const milestones = [
  { year: '2018', place: 'New Jersey', note: 'Founded on the East Coast' },
  { year: '2022', place: 'Denver, CO', note: 'Headquarters & heart of operations' },
]

type AboutUsProps = {
  asPage?: boolean
}

export function AboutUs({ asPage = false }: AboutUsProps) {
  return (
    <>
      {asPage && (
        <section className="relative overflow-hidden bg-primary py-16 text-white lg:py-24">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url(/assets/aboutUs.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" aria-hidden />
          <div
            className="absolute bottom-0 left-0 right-0 h-16"
            style={{
              clipPath: 'polygon(0 100%, 0 40%, 20% 75%, 40% 30%, 60% 70%, 80% 25%, 100% 60%, 100% 100%)',
              background: 'white',
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="summit-section-label mb-4 block text-secondary">About Summit Flooring</span>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]">
              Craftsmanship rooted in the East Coast.
              <span className="mt-2 block text-secondary">Elevated in Denver.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Since 2018, trusted by families and designers who seek elegance, precision, and a truly
              personalized flooring experience.
            </p>
          </div>
        </section>
      )}

      <section
        id={asPage ? undefined : 'about'}
        className={`relative bg-white pb-24 lg:pb-32 ${asPage ? 'pt-16 lg:pt-20' : 'scroll-mt-24 pt-12 lg:pt-16'}`}
      >
        {!asPage && (
          <div
            className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-12 bg-primary lg:h-16"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 82% 40%, 64% 100%, 46% 35%, 28% 100%, 10% 45%, 0 100%)',
            }}
            aria-hidden
          />
        )}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Logo first on mobile, right column on desktop */}
            <div className="relative order-1 min-h-[260px] lg:order-2 lg:col-span-7 lg:min-h-[480px]">
              <div
                className="absolute inset-0 overflow-hidden shadow-[0_32px_64px_-24px_rgba(28,28,31,0.35)]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)',
                }}
              >
                {asPage ? (
                  <>
                    <Image
                      src="/assets/aboutUs.jpg"
                      alt="Summit Flooring team at work - Denver flooring contractor"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                  </>
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-primary px-8 py-10 lg:min-h-[480px]">
                    <div className="absolute inset-0 border border-secondary/20" aria-hidden />
                    <div className="absolute left-6 top-6 h-12 w-px bg-secondary/40" aria-hidden />
                    <div className="absolute left-6 top-6 h-px w-12 bg-secondary/40" aria-hidden />
                    <div className="absolute bottom-6 right-6 h-12 w-px bg-secondary/40" aria-hidden />
                    <div className="absolute bottom-6 right-6 h-px w-12 bg-secondary/40" aria-hidden />
                    <Image
                      src="/assets/logoSummitFlooring.png"
                      alt="Summit Flooring — Denver hardwood and LVP flooring contractor"
                      width={420}
                      height={327}
                      className="relative h-auto w-full max-w-[240px] object-contain sm:max-w-[320px] lg:max-w-[380px]"
                      priority
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="relative order-2 lg:order-1 lg:col-span-5 lg:pt-4">
              <span className="summit-editorial-num absolute -left-1 -top-4 hidden lg:block" aria-hidden>
                01
              </span>
              <span className="summit-section-label mb-4 block">Our Story</span>
              <h2 className="relative text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">
                Built on craftsmanship.
                <span className="mt-1 block text-secondary">Elevated in Denver.</span>
              </h2>
              <div className="summit-accent-line mt-6" />

              <div className="mt-10 space-y-0 border-l-2 border-secondary/40 pl-6">
                {milestones.map((m) => (
                  <div key={m.year} className="relative pb-8 last:pb-0">
                    <span
                      className="absolute -left-[calc(1.5rem+5px)] top-1 h-2.5 w-2.5 rotate-45 border border-secondary bg-white"
                      aria-hidden
                    />
                    <div className="text-2xl font-black tabular-nums text-primary">{m.year}</div>
                    <div className="text-sm font-semibold text-secondary">{m.place}</div>
                    <p className="mt-1 text-sm text-text-light">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 text-text-light">
              <p className="text-lg font-medium leading-relaxed text-text-dark">
                Since 2018, Summit Flooring has been dedicated to transforming homes with craftsmanship,
                passion, and integrity. What began as a small dream on the East Coast has grown into a
                company trusted by families and designers who seek elegance, precision, and a truly
                personalized experience.
              </p>
              <p>
                Born in New Jersey, our work has brought life to high-end residences across NJ, NY, PA,
                and CO — from the iconic streets of Manhattan to the serene luxury of the Hamptons,
                Rumson, and Colts Neck. In 2022, we brought this legacy of excellence to Denver,
                Colorado, making it our new home and the heart of our operations.
              </p>
            </div>
            <div className="space-y-5 text-text-light">
              <p>
                At Summit Flooring, we believe that a floor is more than a surface — it is the
                foundation of every memory created inside a home. That is why our team takes the time to
                understand each project with care, honesty, and technical expertise. Every detail
                matters, and every client&apos;s vision becomes our mission.
              </p>
              <p className="border-l-2 border-secondary pl-5 font-medium italic text-text-dark">
                Our promise is simple: deliver exceptional quality, clear communication, and an
                experience centered on trust. Because for us, your home isn&apos;t just a project — it&apos;s a
                place where life happens.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 divide-x divide-y divide-secondary/30 border border-secondary/30 lg:grid-cols-4 lg:divide-y-0">
            {highlights.map((item, index) => {
              const Icon = item.icon
              const isStar = Icon === Star
              return (
              <div key={index} className="flex flex-col gap-2 px-5 py-6 sm:px-8 sm:py-8">
                <Icon
                  className={`h-5 w-5 text-secondary ${isStar ? 'fill-secondary' : ''}`}
                  aria-hidden
                />
                <span className="text-2xl font-black tabular-nums text-primary sm:text-3xl">{item.value}</span>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">{item.label}</p>
              </div>
            )})}
          </div>
        </div>
      </section>
    </>
  )
}
