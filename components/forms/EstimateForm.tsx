'use client'

import { useMemo, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { BUSINESS_ADDRESS, isFrontRangeServiceZip, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'
import { readStoredAttribution } from '@/lib/attribution'

type EstimateFormData = {
  name: string
  email: string
  phone: string
  zipCode: string
  service?: string
  details?: string
}

function buildEstimateFormSchema(compact: boolean) {
  return z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    zipCode: z
      .string()
      .min(5, 'Enter your ZIP code')
      .refine(
        isFrontRangeServiceZip,
        'We serve the Denver metro & Colorado Front Range (enter a valid ZIP in our service area).'
      ),
    service: compact
      ? z.string().optional()
      : z.string().min(1, 'Please select a service'),
    details: z.string().max(5000).optional(),
  })
}

function inferLeadSource(attr: ReturnType<typeof readStoredAttribution>): string {
  if (!attr) return 'form'
  if (attr.gclid) return 'google_ads'
  if (attr.fbclid) return 'meta_ads'
  if (attr.utmSource) return `utm:${attr.utmSource}`
  return 'form'
}

interface EstimateFormProps {
  /** Pre-select this service value (e.g. "floor-refinishing", "hardwood-installation") when provided. */
  defaultService?: string
  /** Optional project notes (e.g. Floor Customizer selections). */
  prefilledDetails?: string
  /** Use a compact layout (fewer fields) for sidebars. */
  compact?: boolean
  /** Home contact / featured card: 2-col fields, service-first, Summit chrome. */
  featured?: boolean
  /** Called once after a successful submit (e.g. close parent modal). */
  onSuccess?: () => void
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function EstimateForm({
  defaultService,
  prefilledDetails,
  compact = false,
  featured = false,
  onSuccess,
}: EstimateFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const estimateFormSchema = useMemo(() => buildEstimateFormSchema(compact), [compact])

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EstimateFormData>({
    resolver: zodResolver(estimateFormSchema),
    defaultValues: {
      zipCode: '',
      details: prefilledDetails ?? '',
      ...(defaultService ? { service: defaultService } : {}),
    },
  })

  useEffect(() => {
    setSubmitError(null)
  }, [compact, defaultService, featured])

  useEffect(() => {
    if (prefilledDetails) {
      reset((prev) => ({
        ...prev,
        details: prefilledDetails,
        ...(defaultService ? { service: defaultService } : {}),
      }))
    }
  }, [prefilledDetails, defaultService, reset])

  const onSubmit = async (data: EstimateFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '/api/estimates'
      const attribution = readStoredAttribution()
      const { details, ...rest } = data
      const body = {
        ...rest,
        service: data.service?.trim() || null,
        message: details?.trim() || null,
        page: typeof window !== 'undefined' ? window.location.pathname + window.location.search : undefined,
        attribution: attribution && Object.keys(attribution).length > 0 ? attribution : undefined,
        source: inferLeadSource(attribution),
      }

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        const msg =
          typeof payload.message === 'string' ? payload.message : 'Something went wrong. Please try again or call us.'
        throw new Error(msg)
      }

      setSubmitSuccess(true)
      reset({
        zipCode: '',
        details: prefilledDetails ?? '',
        ...(defaultService ? { service: defaultService } : {}),
      })

      onSuccess?.()

      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'generate_lead', {
          currency: 'USD',
          value: 1,
          event_category: 'lead_generation',
          event_label: 'estimate_form',
        })
      }

      const adsSendTo = process.env.NEXT_PUBLIC_GADS_CONVERSION_SEND_TO
      if (adsSendTo && typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'conversion', {
          send_to: adsSendTo,
        })
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitError(error instanceof Error ? error.message : 'Submission failed. Please call us or try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <div
        className={
          featured
            ? 'border border-secondary/40 bg-secondary-50/80 px-6 py-10 text-center sm:px-8'
            : 'rounded-xl border border-green-200 bg-green-50 p-6 text-center sm:p-8'
        }
        style={
          featured
            ? {
                clipPath:
                  'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
              }
            : undefined
        }
        role="status"
      >
        <h3 className={`mb-2 text-xl font-bold ${featured ? 'text-primary' : 'text-green-900'}`}>
          You&apos;re on the list
        </h3>
        <p className={`mb-6 leading-relaxed ${featured ? 'text-text-light' : 'text-green-800'}`}>
          We&apos;ll reach out within <strong className={featured ? 'text-primary' : undefined}>one business day</strong>.
          If your project is urgent, call us now — quotes stay free and there&apos;s no obligation.
        </p>
        <a
          href={SITE_PHONE_TEL}
          className="cta-button mb-4 inline-flex w-full min-w-[240px] justify-center gap-2 text-base sm:w-auto"
        >
          <Phone className="h-5 w-5" aria-hidden />
          Call {SITE_PHONE_DISPLAY}
        </a>
      </div>
    )
  }

  const inputClass = featured
    ? 'w-full border border-primary/15 bg-white px-4 py-3 text-primary shadow-sm transition focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30'
    : compact
      ? 'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500'
      : 'w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500'
  const labelClass = featured
    ? 'mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-primary/70'
    : compact
      ? 'mb-0.5 block text-xs font-medium text-gray-700'
      : 'mb-1 block text-sm font-medium text-gray-700'
  const idPrefix = featured ? 'featured' : compact ? 'compact' : 'full'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={featured ? 'space-y-5' : compact ? 'space-y-3' : 'space-y-4'}>
      {featured ? (
        <div className="border-b border-primary/10 pb-4">
          <p className="text-sm font-medium text-primary">About a minute to complete</p>
          <p className="mt-1 text-sm text-text-light">
            Share a few details and we&apos;ll prepare your free estimate.
          </p>
        </div>
      ) : null}

      {submitError && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {submitError}{' '}
          <a href={SITE_PHONE_TEL} className="font-semibold underline">
            Call {SITE_PHONE_DISPLAY}
          </a>
        </div>
      )}

      {!compact && (
        <div>
          <label htmlFor={`${idPrefix}-service`} className={labelClass}>
            What do you need? *
          </label>
          <select {...register('service')} id={`${idPrefix}-service`} className={inputClass}>
            <option value="">Select a service</option>
            <option value="hardwood-refinishing">Hardwood Refinishing</option>
            <option value="hardwood-installation">Hardwood Installation</option>
            <option value="vinyl-flooring">Vinyl / LVP / LVT Flooring</option>
            <option value="tile-flooring">Tile Flooring</option>
            <option value="epoxy-flooring">Epoxy Flooring</option>
            <option value="floor-refinishing">Floor Refinishing</option>
            <option value="flooring-repairs">Flooring Repairs</option>
            <option value="commercial-flooring">Commercial Flooring</option>
            <option value="residential-flooring">Residential Flooring</option>
          </select>
          {errors.service && <p className="mt-0.5 text-xs text-red-600">{errors.service.message}</p>}
        </div>
      )}

      <div className={featured ? 'grid grid-cols-1 gap-5 sm:grid-cols-2' : undefined}>
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            Full name *
          </label>
          <input
            {...register('name')}
            type="text"
            id={`${idPrefix}-name`}
            className={inputClass}
            placeholder="Jane Smith"
            autoComplete="name"
          />
          {errors.name && <p className="mt-0.5 text-xs text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelClass}>
            Email *
          </label>
          <input
            {...register('email')}
            type="email"
            id={`${idPrefix}-email`}
            className={inputClass}
            placeholder="jane@example.com"
            autoComplete="email"
          />
          {errors.email && <p className="mt-0.5 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className={featured ? 'grid grid-cols-1 gap-5 sm:grid-cols-2' : undefined}>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
            Phone *
          </label>
          <input
            {...register('phone')}
            type="tel"
            id={`${idPrefix}-phone`}
            className={inputClass}
            placeholder="(720) 555-0100"
            autoComplete="tel"
          />
          {errors.phone && <p className="mt-0.5 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-zip`} className={labelClass}>
            ZIP code *
          </label>
          <input
            {...register('zipCode')}
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            id={`${idPrefix}-zip`}
            className={inputClass}
            placeholder={BUSINESS_ADDRESS.postalCode}
            maxLength={10}
          />
          {errors.zipCode && <p className="mt-0.5 text-xs text-red-600">{errors.zipCode.message}</p>}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={`${idPrefix}-details`} className={labelClass}>
            Project details {prefilledDetails ? '(from Floor Customizer)' : '(optional)'}
          </label>
          <textarea
            {...register('details')}
            id={`${idPrefix}-details`}
            rows={featured ? 3 : prefilledDetails ? 6 : 4}
            className={inputClass}
            placeholder="Rooms, timeline, pets, or anything else we should know."
          />
          {errors.details && <p className="mt-0.5 text-xs text-red-600">{errors.details.message}</p>}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`cta-button w-full disabled:cursor-not-allowed disabled:opacity-50 ${
          featured ? 'py-4 text-lg' : compact ? 'py-2.5 text-sm' : 'py-3.5 text-base'
        }`}
      >
        {isSubmitting ? 'Sending…' : featured ? 'Get my free estimate →' : 'Request my free quote'}
      </button>

      <p
        className={`text-center leading-snug ${
          featured ? 'text-xs text-text-light' : compact ? 'text-[10px] text-gray-500' : 'text-xs text-gray-500'
        }`}
      >
        No obligation · We never sell your info · Typical reply within one business day
      </p>
      {compact && (
        <p className="text-center text-[10px] text-gray-500">
          <Link href="/free-estimate" className="font-medium text-primary hover:underline">
            Full estimate form →
          </Link>
        </p>
      )}
    </form>
  )
}
