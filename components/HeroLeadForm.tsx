'use client'

/**
 * Compact lead form for service/location sidebars and mobile hero CTAs.
 * Submits via the submitLead server action; shows loading, success, and inline errors.
 *
 * @param defaultService - Pre-selects service value (matches submitLead enum).
 * @param formId - Optional id for accessibility (e.g. linking labels).
 */
import { useState } from 'react'
import { submitLead, type SubmitLeadState } from '@/app/actions/submitLead'
import { CheckCircle2, Loader2 } from 'lucide-react'

const SERVICE_OPTIONS = [
  { value: 'hardwood-installation', label: 'Hardwood Installation' },
  { value: 'hardwood-refinishing', label: 'Hardwood Refinishing' },
  { value: 'lvp-installation', label: 'LVP Installation' },
  { value: 'laminate', label: 'Laminate' },
  { value: 'water-damage', label: 'Water Damage Repair' },
  { value: 'custom-stairs', label: 'Custom Stairs' },
  { value: 'not-sure', label: 'Not Sure Yet' },
] as const

const SOURCE_OPTIONS = [
  { value: '', label: '—' },
  { value: 'google', label: 'Google' },
  { value: 'referral', label: 'Referral' },
  { value: 'social', label: 'Social Media' },
  { value: 'driving', label: 'Driving By' },
  { value: 'other', label: 'Other' },
] as const

export function HeroLeadForm({
  defaultService,
  formId = 'hero-lead-form',
}: {
  defaultService?: string
  formId?: string
}) {
  const [pending, setPending] = useState(false)
  const [state, setState] = useState<SubmitLeadState | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    setState(null)
    const fd = new FormData(e.currentTarget)
    try {
      const result = await submitLead(fd)
      setState(result)
      if (result.success) {
        e.currentTarget.reset()
        if (defaultService) {
          const sel = e.currentTarget.elements.namedItem('service') as HTMLSelectElement | null
          if (sel) sel.value = defaultService
        }
      }
    } finally {
      setPending(false)
    }
  }

  if (state?.success) {
    return (
      <div
        className="rounded-lg border border-green-200 bg-green-50 p-4 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto mb-2 h-10 w-10 text-green-600" aria-hidden />
        <p className="font-medium text-green-900">{state.message}</p>
      </div>
    )
  }

  return (
    <form id={formId} onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={`${formId}-name`} className="mb-1 block text-sm font-medium text-gray-700">
          Full Name <span className="text-red-600">*</span>
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-phone`} className="mb-1 block text-sm font-medium text-gray-700">
          Phone Number <span className="text-red-600">*</span>
        </label>
        <input
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          placeholder="(720) 555-0100"
          pattern="^[\\d\\s()+\\-.]{10,}$"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-service`} className="mb-1 block text-sm font-medium text-gray-700">
          Service Needed <span className="text-red-600">*</span>
        </label>
        <select
          id={`${formId}-service`}
          name="service"
          required
          defaultValue={defaultService ?? ''}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="" disabled>
            Select…
          </option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${formId}-source`} className="mb-1 block text-sm font-medium text-gray-700">
          How did you hear about us? <span className="font-normal text-gray-500">(optional)</span>
        </label>
        <select
          id={`${formId}-source`}
          name="source"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {SOURCE_OPTIONS.map((o) => (
            <option key={o.value || 'none'} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {state && !state.success && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-base font-semibold text-white shadow-md transition hover:bg-primary-600 disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          'Get My Free Estimate →'
        )}
      </button>
    </form>
  )
}
