import { Metadata } from 'next'
import Link from 'next/link'
import { EstimateForm } from '@/components/forms/EstimateForm'
import { CheckCircle, Phone, Clock, Shield, Star, MapPin } from 'lucide-react'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import {
  BUSINESS_ADDRESS,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  getBusinessAddressCityStateZip,
  getGoogleMapsBusinessSearchUrl,
} from '@/lib/siteConfig'
import { buildFloorCustomizerPrefill } from '@/lib/floorCustomizerUrl'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Free In-Home Flooring Estimate | Denver',
  description:
    'Request a free, no-obligation flooring quote in the Denver metro. Fast reply, licensed crew, hardwood LVP refinishing. Call or book online.',
  keywords: ['free estimate', 'flooring estimate Denver', 'flooring quote', 'hardwood estimate Colorado'],
  canonical: '/free-estimate',
  useTitleAndDescriptionAsFull: true,
})

const benefits = [
  'Same-day or next-day callback during business hours',
  'Clear scope and pricing—no surprise “lowball then change order” games',
  'Licensed & insured crews across the Denver metro & Front Range',
  'Works with homeowners, landlords, and investors',
]

export default function FreeEstimatePage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>
}) {
  const prefilledDetails = buildFloorCustomizerPrefill(searchParams)
  const fromFloorCustomizer = Boolean(prefilledDetails)

  return (
    <div className="bg-white">
      <section className="py-12 lg:py-16 bg-gradient-to-b from-primary-50/80 to-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600 mb-2">
              Denver metro · ~40 mi service radius
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4 text-balance">
              Get your free flooring estimate
            </h1>
            <p className="text-lg sm:text-xl text-text-light mb-6">
              Tell us what you&apos;re planning—we&apos;ll confirm we serve your ZIP and follow up with next steps.
              Prefer the phone?{' '}
              <a href={SITE_PHONE_TEL} className="font-semibold text-primary hover:underline">
                Call {SITE_PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href={SITE_PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary px-5 py-3 text-base font-bold text-text-dark shadow-md hover:bg-secondary-100 transition-colors"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden />
                Call now
              </a>
              <Link
                href="/reviews"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <Star className="h-4 w-4 fill-secondary text-secondary" aria-hidden />
                See Google reviews
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-primary mb-1">Request a quote</h2>
                <p className="text-text-light text-sm mb-6">Takes about one minute. We reply within one business day.</p>
                <EstimateForm
                  defaultService={fromFloorCustomizer ? 'hardwood-installation' : undefined}
                  prefilledDetails={prefilledDetails}
                />
              </div>
            </div>

            <div className="lg:col-span-1 order-1 lg:order-2 space-y-6">
              <div className="rounded-xl bg-primary-50 border border-primary-100 p-6">
                <h3 className="text-lg font-bold text-primary mb-4">Why homeowners start here</h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-gray-800">
                      <CheckCircle className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" aria-hidden />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="h-6 w-6 text-primary-600 shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-1">Office</h3>
                    <p className="text-sm text-gray-700">
                      {BUSINESS_ADDRESS.streetAddress}
                      <br />
                      {getBusinessAddressCityStateZip()}
                    </p>
                    <a
                      href={getGoogleMapsBusinessSearchUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary hover:underline mt-2 inline-block"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-primary mb-3">Call the office</h3>
                <a
                  href={SITE_PHONE_TEL}
                  className="flex items-center gap-3 text-primary font-bold text-lg mb-3 hover:underline"
                >
                  <Phone className="h-6 w-6 shrink-0" aria-hidden />
                  {SITE_PHONE_DISPLAY}
                </a>
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                  <Clock className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden />
                  <span>Monday–Friday, 8am–5pm (Mountain)</span>
                </div>
                <p className="text-sm text-gray-600">
                  If we miss you, leave a voicemail—we return every lead.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <Shield className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <h3 className="font-bold text-primary mb-1">Trust & warranty</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Licensed and insured. Workmanship warranty details on our{' '}
                      <Link href="/warranty" className="font-semibold text-primary hover:underline">
                        warranty page
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
