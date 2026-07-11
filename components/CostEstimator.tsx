'use client'

import { useMemo, useState } from 'react'
import { submitEstimateRequest, type SubmitEstimateState } from '@/app/actions/submitEstimateRequest'
import { CheckCircle2, Footprints, Loader2 } from 'lucide-react'

type EstimateService = 'hardwood-installation' | 'hardwood-refinishing' | 'lvp-installation' | 'laminate'
type Tier = 'basic' | 'standard' | 'premium'

const SERVICE_OPTIONS: { value: EstimateService; label: string }[] = [
  { value: 'hardwood-installation', label: 'Hardwood Installation' },
  { value: 'hardwood-refinishing', label: 'Hardwood Refinishing' },
  { value: 'lvp-installation', label: 'LVP Installation' },
  { value: 'laminate', label: 'Laminate' },
]

const RATES: Record<EstimateService, Record<Tier, [number, number]>> = {
  'hardwood-installation': {
    basic: [6, 8],
    standard: [9, 12],
    premium: [13, 18],
  },
  'hardwood-refinishing': {
    basic: [3, 4],
    standard: [4, 6],
    premium: [6, 8],
  },
  'lvp-installation': {
    basic: [4, 5],
    standard: [5, 7],
    premium: [7, 10],
  },
  laminate: {
    basic: [3, 5],
    standard: [5, 7],
    premium: [7, 9],
  },
}

const TIERS: { value: Tier; label: string }[] = [
  { value: 'basic', label: 'Basic' },
  { value: 'standard', label: 'Standard' },
  { value: 'premium', label: 'Premium' },
]

/** Extra $/sqft applied to low and high ends of the ballpark range (hardwood only). */
const HIGH_TRAFFIC_PER_SQFT: [number, number] = [0.75, 1.5]

function isHardwoodService(s: EstimateService): boolean {
  return s === 'hardwood-installation' || s === 'hardwood-refinishing'
}

function formatMoney(n: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function CostEstimator() {
  const [sqft, setSqft] = useState(1200)
  const [service, setService] = useState<EstimateService>('hardwood-installation')
  const [tier, setTier] = useState<Tier>('standard')
  const [highTrafficAddOn, setHighTrafficAddOn] = useState(false)
  const [email, setEmail] = useState('')
  const [pending, setPending] = useState(false)
  const [quoteState, setQuoteState] = useState<SubmitEstimateState | null>(null)

  const [low, high] = useMemo(() => {
    const [a, b] = RATES[service][tier]
    let lo = Math.round(sqft * a)
    let hi = Math.round(sqft * b)
    if (highTrafficAddOn && isHardwoodService(service)) {
      lo += Math.round(sqft * HIGH_TRAFFIC_PER_SQFT[0])
      hi += Math.round(sqft * HIGH_TRAFFIC_PER_SQFT[1])
    }
    return [lo, hi] as const
  }, [service, tier, sqft, highTrafficAddOn])

  async function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPending(true)
    setQuoteState(null)
    const fd = new FormData()
    fd.set('email', email)
    fd.set('squareFootage', String(sqft))
    fd.set('service', service)
    fd.set('qualityTier', tier)
    fd.set('highTrafficAddOn', highTrafficAddOn && isHardwoodService(service) ? 'true' : 'false')
    try {
      const res = await submitEstimateRequest(fd)
      setQuoteState(res)
      if (res.success) setEmail('')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Project cost estimator</h2>
      <p className="mt-1 text-sm text-gray-600">Adjust the values — your estimate updates instantly.</p>

      <div className="mt-6 space-y-6">
        <div>
          <label htmlFor="cost-est-sqft" className="mb-2 block text-sm font-medium text-gray-700">
            Square footage
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id="cost-est-sqft"
              type="number"
              min={100}
              max={5000}
              step={50}
              value={sqft}
              onChange={(e) => {
                const v = Number(e.target.value)
                if (Number.isNaN(v)) return
                setSqft(Math.min(5000, Math.max(100, Math.round(v / 50) * 50)))
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:max-w-[140px]"
            />
            <input
              type="range"
              min={100}
              max={5000}
              step={50}
              value={sqft}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="h-2 w-full flex-1 cursor-pointer accent-primary"
              aria-label="Square footage"
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">100–5,000 sq ft (steps of 50)</p>
        </div>

        <div>
          <label htmlFor="cost-est-service" className="mb-2 block text-sm font-medium text-gray-700">
            Service type
          </label>
          <select
            id="cost-est-service"
            value={service}
            onChange={(e) => {
              const v = e.target.value as EstimateService
              setService(v)
              if (!isHardwoodService(v)) setHighTrafficAddOn(false)
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="mb-2 block text-sm font-medium text-gray-700">Quality tier</span>
          <div className="flex flex-wrap gap-2">
            {TIERS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setTier(t.value)}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  tier === t.value
                    ? 'bg-primary text-white shadow-md'
                    : 'border-2 border-gray-200 bg-gray-50 text-gray-800 hover:border-primary/40'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {isHardwoodService(service) ? (
          <div className="rounded-xl border border-primary/25 bg-primary-50/50 p-4 shadow-sm">
            <label className="flex cursor-pointer gap-3 sm:gap-4">
              <input
                type="checkbox"
                checked={highTrafficAddOn}
                onChange={(e) => setHighTrafficAddOn(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 text-primary focus:ring-primary"
                aria-describedby="cost-est-high-traffic-desc"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-semibold text-gray-900">
                  <Footprints className="h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                  High traffic add-on
                </span>
                <span id="cost-est-high-traffic-desc" className="mt-1 block text-sm leading-relaxed text-gray-600">
                  Extra-durable finish system for busy areas—hallways, kitchens, kids, and pets. Adds roughly{' '}
                  {formatMoney(Math.round(sqft * HIGH_TRAFFIC_PER_SQFT[0]))}–
                  {formatMoney(Math.round(sqft * HIGH_TRAFFIC_PER_SQFT[1]))} to this ballpark (varies by scope).
                </span>
              </span>
            </label>
          </div>
        ) : null}
      </div>

      <p className="mt-8 text-lg font-bold text-gray-900 md:text-xl">
        Estimated cost: {formatMoney(low)} – {formatMoney(high)}
      </p>

      <p className="mt-6 text-sm font-medium text-gray-800">
        Want a precise number? Get a free on-site estimate.
      </p>

      {quoteState?.success ? (
        <div
          className="mt-3 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden />
          <span>{quoteState.message}</span>
        </div>
      ) : (
        <form onSubmit={handleQuoteSubmit} className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="you@email.com"
            className="w-full flex-1 rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-primary-600 disabled:opacity-60"
          >
            {pending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Sending…
              </>
            ) : (
              'Send Me a Quote'
            )}
          </button>
        </form>
      )}

      {quoteState && !quoteState.success && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {quoteState.error}
        </p>
      )}

      <p className="mt-6 text-xs leading-relaxed text-gray-500">
        Estimates are approximate and vary based on subfloor condition, room layout, and materials. Optional
        add-ons (such as high traffic) are typical upgrade ranges—not binding line items. Final pricing is
        provided after an on-site visit.
      </p>
    </div>
  )
}
