import { CheckCircle2, Clock, Phone, Shield } from 'lucide-react'
import { EstimateForm } from '@/components/forms/EstimateForm'
import { SERVICE_AREA_SHORT, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

const trustPoints = [
  { icon: Clock, label: 'Reply within 1 business day' },
  { icon: Shield, label: 'No obligation · free visit' },
  { icon: CheckCircle2, label: 'Clear scope & pricing' },
]

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-secondary-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="summit-section-label mb-4 block">Get Started</span>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">
            Request Your Free Quote
          </h2>
          <div className="mx-auto summit-accent-line mt-5" />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-light sm:text-lg">
            Tell us about your project — we&apos;ll follow up with a clear, no-pressure estimate for your
            Denver-area home or job site.
          </p>
        </div>

        <div className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {trustPoints.map(({ icon: Icon, label }) => (
            <div key={label} className="inline-flex items-center gap-2 text-sm text-primary/80">
              <Icon className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div
          className="mx-auto mt-10 max-w-2xl border border-primary/10 bg-white p-6 shadow-[0_28px_70px_-28px_rgba(28,28,31,0.45)] sm:p-8 lg:p-10"
          style={{
            clipPath:
              'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
          }}
        >
          <EstimateForm featured />
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-6">
          <a
            href={SITE_PHONE_TEL}
            className="cta-button-secondary inline-flex items-center gap-2 px-6 py-3 text-sm"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Prefer to talk? Call {SITE_PHONE_DISPLAY}
          </a>
          <p className="text-xs text-text-light">{SERVICE_AREA_SHORT}</p>
        </div>
      </div>
    </section>
  )
}
