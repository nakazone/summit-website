'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Playfair_Display } from 'next/font/google'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { AddOnId, FinishCustomizer, GradeCustomizer, StainCustomizer, WoodSpeciesCustomizer } from '@/types/floorCustomizer'
import { buildFloorCustomizerPrefillFromSelection } from '@/lib/floorCustomizerUrl'
import { floorCustomizerInlineTheme } from '@/lib/floorCustomizerTheme'
import { readStoredAttribution } from '@/lib/attribution'
import { isFrontRangeServiceZip, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'
import { ModalSuccessState } from '@/components/floor-customizer/ModalSuccessState'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const modalLabelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#6B6560]'
const modalFieldClass =
  'w-full rounded-sm border border-[#e4e4e6] bg-[#FAFAF8] px-4 py-3 text-sm text-[#151517] transition focus:border-[#d6c4a8] focus:outline-none focus:ring-2 focus:ring-[#d6c4a8]/25'
const modalFieldErrorClass = 'border-red-600'

type Props = {
  open: boolean
  onClose: () => void
  species: WoodSpeciesCustomizer | null
  grade: GradeCustomizer | null
  stain: StainCustomizer | null
  finish: FinishCustomizer | null
  addOnIds: AddOnId[]
}

type FieldErrors = Partial<Record<'fullName' | 'email' | 'phone' | 'zipCode' | 'details', string>>

function inferLeadSource(attr: ReturnType<typeof readStoredAttribution>): string {
  if (!attr) return 'form'
  if (attr.gclid) return 'google_ads'
  if (attr.fbclid) return 'meta_ads'
  if (attr.utmSource) return `utm:${attr.utmSource}`
  return 'form'
}

function validate(data: {
  fullName: string
  email: string
  phone: string
  zipCode: string
}): FieldErrors {
  const errors: FieldErrors = {}
  if (!data.fullName.trim()) errors.fullName = 'Name is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Valid email required'
  const phoneDigits = data.phone.replace(/\D/g, '')
  if (phoneDigits.length !== 10) errors.phone = 'Valid US phone required'
  const zipDigits = data.zipCode.replace(/\D/g, '').slice(0, 5)
  if (!/^\d{5}$/.test(zipDigits)) errors.zipCode = '5-digit ZIP required'
  else if (!isFrontRangeServiceZip(data.zipCode))
    errors.zipCode = 'We serve the Denver metro & Front Range (enter a valid ZIP in our service area).'
  return errors
}

function buildSummaryLine(
  species: WoodSpeciesCustomizer | null,
  grade: GradeCustomizer | null,
  stain: StainCustomizer | null,
  finish: FinishCustomizer | null,
  addOnIds: AddOnId[],
): string {
  const core = [species?.name, grade?.name, stain?.name, finish?.label].filter(Boolean)
  const line = core.join(' · ')
  if (addOnIds.includes('high-traffic-coat')) return line ? `${line} · + High Traffic Coat` : '+ High Traffic Coat'
  return line || '—'
}

export function EstimateModal({ open, onClose, species, grade, stain, finish, addOnIds }: Props) {
  const titleId = useId()
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const [mounted, setMounted] = useState(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [success, setSuccess] = useState<{ firstName: string; email: string; summary: string } | null>(null)

  const prefilledBlock = useMemo(
    () => buildFloorCustomizerPrefillFromSelection({ species, grade, stain, finish, addOnIds }),
    [species, grade, stain, finish, addOnIds],
  )

  const summaryLine = useMemo(
    () => buildSummaryLine(species, grade, stain, finish, addOnIds),
    [species, grade, stain, finish, addOnIds],
  )

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) {
      setFullName('')
      setEmail('')
      setPhone('')
      setZipCode('')
      setDetails('')
      setErrors({})
      setSubmitError(null)
      setSuccess(null)
      return
    }
    const t = window.requestAnimationFrame(() => firstFieldRef.current?.focus())
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.cancelAnimationFrame(t)
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    const v = validate({ fullName, email, phone, zipCode })
    setErrors(v)
    if (Object.keys(v).length > 0) return

    setSubmitting(true)
    try {
      const lines = [
        prefilledBlock,
        '',
        '--- Form ---',
        `Add-on High Traffic Coat: ${addOnIds.includes('high-traffic-coat') ? 'Yes' : 'No'}`,
        details.trim() ? `Notes: ${details.trim()}` : '',
      ].filter(Boolean)
      const message = lines.join('\n')

      const attribution = readStoredAttribution()
      const body = {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        zipCode: zipCode.replace(/\D/g, '').slice(0, 5),
        service: 'hardwood-installation',
        message: message || null,
        page: typeof window !== 'undefined' ? `${window.location.pathname}${window.location.search}` : '/floor-customizer',
        attribution: attribution && Object.keys(attribution).length > 0 ? attribution : undefined,
        source: inferLeadSource(attribution),
      }

      const res = await fetch(process.env.NEXT_PUBLIC_FORM_ENDPOINT || '/api/estimates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg =
          typeof payload.message === 'string' ? payload.message : 'Something went wrong. Please try again or call us.'
        throw new Error(msg)
      }

      const first = fullName.trim().split(/\s+/)[0] || 'there'
      setSuccess({ firstName: first, email: email.trim(), summary: summaryLine })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!mounted) return null

  const theme = floorCustomizerInlineTheme()

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className={`${playfair.variable} fixed inset-0 z-[60] font-sans antialiased`} style={theme} role="presentation">
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-end justify-center bg-[rgba(0,0,0,0.55)] p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-[100dvh] w-full max-w-lg flex-col overflow-hidden bg-white shadow-2xl sm:max-h-[min(92vh,880px)] sm:rounded-sm"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#e4e4e6] bg-white px-4 py-3 sm:px-5">
                <Image
                  src="/assets/logoSummitFlooring.png"
                  alt="Summit Flooring"
                  width={120}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-sm p-2 text-[#6B6560] transition hover:bg-[#faf7f2]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <AnimatePresence mode="wait">
                  {success ? (
                    <ModalSuccessState
                      key="success"
                      firstName={success.firstName}
                      email={success.email}
                      summaryLine={success.summary}
                      onClose={() => {
                        setSuccess(null)
                        onClose()
                      }}
                    />
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.25 }}
                      className="px-4 py-6 sm:px-6 sm:py-8"
                    >
                      <h2
                        id={titleId}
                        className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#151517] sm:text-3xl"
                      >
                        Get Your Free Estimate
                      </h2>
                      <p className="mt-2 text-sm text-[#6B6560]">We&apos;ll contact you within 1 business day.</p>

                      <div className="mt-6 rounded-sm border border-[#e4d6c4] bg-[#faf7f2] p-4 sm:p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B6560]">Your floor selections</p>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-[#151517]">
                          {summaryLine}
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        {submitError && (
                          <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
                            {submitError}
                          </p>
                        )}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-1">
                            <label htmlFor="fc-est-name" className={modalLabelClass}>
                              Full name *
                            </label>
                            <input
                              ref={firstFieldRef}
                              id="fc-est-name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className={`${modalFieldClass} ${errors.fullName ? modalFieldErrorClass : ''}`}
                              autoComplete="name"
                            />
                            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                          </div>
                          <div className="sm:col-span-1">
                            <label htmlFor="fc-est-phone" className={modalLabelClass}>
                              Phone *
                            </label>
                            <input
                              id="fc-est-phone"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className={`${modalFieldClass} ${errors.phone ? modalFieldErrorClass : ''}`}
                              autoComplete="tel"
                              placeholder="(720) 555-0100"
                            />
                            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                          </div>
                          <div className="sm:col-span-1">
                            <label htmlFor="fc-est-email" className={modalLabelClass}>
                              Email *
                            </label>
                            <input
                              id="fc-est-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className={`${modalFieldClass} ${errors.email ? modalFieldErrorClass : ''}`}
                              autoComplete="email"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                          </div>
                          <div className="sm:col-span-1">
                            <label htmlFor="fc-est-zip" className={modalLabelClass}>
                              ZIP code *
                            </label>
                            <input
                              id="fc-est-zip"
                              value={zipCode}
                              onChange={(e) => setZipCode(e.target.value)}
                              className={`${modalFieldClass} ${errors.zipCode ? modalFieldErrorClass : ''}`}
                              inputMode="numeric"
                              autoComplete="postal-code"
                              maxLength={10}
                            />
                            {errors.zipCode && <p className="mt-1 text-xs text-red-600">{errors.zipCode}</p>}
                          </div>
                        </div>
                        <div>
                          <label htmlFor="fc-est-details" className={modalLabelClass}>
                            Additional details (optional)
                          </label>
                          <textarea
                            id="fc-est-details"
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            rows={4}
                            className={`${modalFieldClass} resize-y`}
                            placeholder="e.g. room size, timeline, existing floors"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex w-full items-center justify-center rounded-lg bg-[#151517] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#141416] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {submitting ? 'Sending…' : 'Request My Free Estimate →'}
                        </button>
                        <p className="text-center text-xs text-[#6B6560]">
                          No obligation · We never sell your info
                          <br />
                          Typical reply within 1 business day
                        </p>
                        <div className="relative py-2 text-center text-xs text-[#6B6560]">
                          <span className="relative z-[1] bg-white px-2">or</span>
                          <div className="absolute left-0 right-0 top-1/2 z-0 h-px bg-[#e4e4e6]" aria-hidden />
                        </div>
                        <p className="text-center text-sm text-[#151517]">
                          <span className="font-medium">Prefer a call?</span>{' '}
                          <a href={SITE_PHONE_TEL} className="font-semibold text-[#d6c4a8] underline-offset-2 hover:underline">
                            {SITE_PHONE_DISPLAY}
                          </a>
                        </p>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
