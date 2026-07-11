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
  /** Called once after a successful submit (e.g. close parent modal). */
  onSuccess?: () => void
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function EstimateForm({ defaultService, prefilledDetails, compact = false, onSuccess }: EstimateFormProps) {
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
  }, [compact, defaultService])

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
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 sm:p-8 text-center">
        <h3 className="mb-2 text-xl font-bold text-green-900">You&apos;re on the list</h3>
        <p className="text-green-800 mb-6 leading-relaxed">
          We&apos;ll reach out within <strong>one business day</strong>. If your project is urgent, call us now—quotes
          stay free and there&apos;s no obligation.
        </p>
        <a
          href={SITE_PHONE_TEL}
          className="cta-button-secondary mb-4 inline-flex w-full sm:w-auto min-w-[240px] justify-center gap-2 text-base"
        >
          <Phone className="h-5 w-5" aria-hidden />
          Call {SITE_PHONE_DISPLAY}
        </a>
        <p className="text-sm text-green-800/90">
          <Link href="/reviews" className="font-semibold underline underline-offset-2 hover:text-green-900">
            Read Google reviews
          </Link>{' '}
          from Denver-area homeowners.
        </p>
      </div>
    )
  }

  const inputClass = compact
    ? 'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500'
    : 'w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500'
  const labelClass = compact
    ? 'block text-xs font-medium text-gray-700 mb-0.5'
    : 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={compact ? 'space-y-3' : 'space-y-4'}>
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

      <div>
        <label htmlFor={compact ? 'name-compact' : 'name'} className={labelClass}>
          Full name *
        </label>
        <input
          {...register('name')}
          type="text"
          id={compact ? 'name-compact' : 'name'}
          className={inputClass}
          placeholder="John Doe"
          autoComplete="name"
        />
        {errors.name && (
          <p className="mt-0.5 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor={compact ? 'email-compact' : 'email'} className={labelClass}>
          Email *
        </label>
        <input
          {...register('email')}
          type="email"
          id={compact ? 'email-compact' : 'email'}
          className={inputClass}
          placeholder="john@example.com"
          autoComplete="email"
        />
        {errors.email && (
          <p className="mt-0.5 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor={compact ? 'phone-compact' : 'phone'} className={labelClass}>
          Phone *
        </label>
        <input
          {...register('phone')}
          type="tel"
          id={compact ? 'phone-compact' : 'phone'}
          className={inputClass}
          placeholder="(720) 555-0100"
          autoComplete="tel"
        />
        {errors.phone && (
          <p className="mt-0.5 text-xs text-red-600">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label htmlFor={compact ? 'zip-compact' : 'zip'} className={labelClass}>
          ZIP code *
        </label>
        <input
          {...register('zipCode')}
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          id={compact ? 'zip-compact' : 'zip'}
          className={inputClass}
          placeholder={BUSINESS_ADDRESS.postalCode}
          maxLength={10}
        />
        {errors.zipCode && (
          <p className="mt-0.5 text-xs text-red-600">{errors.zipCode.message}</p>
        )}
      </div>

      {!compact && (
        <div>
          <label htmlFor="details" className={labelClass}>
            Project details {prefilledDetails ? '(from Floor Customizer)' : '(optional)'}
          </label>
          <textarea
            {...register('details')}
            id="details"
            rows={prefilledDetails ? 6 : 4}
            className={inputClass}
            placeholder="Rooms, timeline, pets, or selections you want us to know about."
          />
          {errors.details && (
            <p className="mt-0.5 text-xs text-red-600">{errors.details.message}</p>
          )}
        </div>
      )}

      {!compact && (
        <div>
          <label htmlFor="service" className={labelClass}>
            What do you need? *
          </label>
          <select
            {...register('service')}
            id="service"
            className={inputClass}
          >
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
          {errors.service && (
            <p className="mt-0.5 text-xs text-red-600">{errors.service.message}</p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`cta-button w-full disabled:opacity-50 disabled:cursor-not-allowed ${compact ? 'py-2.5 text-sm' : 'py-3.5 text-base'}`}
      >
        {isSubmitting ? 'Sending…' : 'Request my free quote'}
      </button>

      <p className={`text-center text-gray-500 ${compact ? 'text-[10px]' : 'text-xs'} leading-snug`}>
        No obligation · We never sell your info · Typical reply within one business day
      </p>
      {compact && (
        <p className="text-[10px] text-gray-500 text-center">
          <Link href="/free-estimate" className="text-primary font-medium hover:underline">
            Full estimate form →
          </Link>
        </p>
      )}
    </form>
  )
}
