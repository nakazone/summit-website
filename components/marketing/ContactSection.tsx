import { MapPin } from 'lucide-react'
import { ContactGallery } from '@/components/marketing/ContactGallery'
import { EstimateForm } from '@/components/forms/EstimateForm'
import {
  BUSINESS_ADDRESS,
  getBusinessAddressCityStateZip,
  getGoogleMapsBusinessSearchUrl,
} from '@/lib/siteConfig'

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Left: editorial header + gallery */}
          <div>
            <span className="summit-section-label mb-4 block">Get Started</span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl">
              Ready to Transform Your Denver Home&apos;s Floors?
            </h2>
            <div className="summit-accent-line mt-5" />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-text-light">
              Get your free in-home estimate today. We&apos;ll visit your Denver area home to assess your
              flooring needs and provide a detailed, no-obligation quote within 24 hours.
            </p>
            <div className="mt-10 w-full min-h-[320px] lg:min-h-[420px]">
              <ContactGallery />
            </div>
          </div>

          {/* Right: form */}
          <div className="flex flex-col">
            <div
              className="flex flex-1 flex-col border border-primary/10 bg-secondary-50/50 p-6 sm:p-8"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
              }}
            >
              <h3 className="mb-2 text-xl font-bold text-primary">Get Your Free Flooring Estimate</h3>
              <p className="mb-6 text-sm text-text-light">
                Fill out the form below and we&apos;ll contact you within 24 hours
              </p>
              <EstimateForm />
              <p className="mt-4 text-center text-xs text-text-light">
                ✓ No obligation · ✓ Free in-home consultation · ✓ Same-day response · ✓ Serving all
                Denver metro areas
              </p>
              <p className="mt-4 flex justify-center text-xs text-text-light">
                <span className="inline-flex max-w-sm items-start gap-2 text-left">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  <span>
                    <span className="block font-semibold text-text-dark">{BUSINESS_ADDRESS.streetAddress}</span>
                    <span className="block">{getBusinessAddressCityStateZip()}</span>
                    <a
                      href={getGoogleMapsBusinessSearchUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-primary hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
