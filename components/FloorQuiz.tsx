'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { HeroLeadForm } from '@/components/HeroLeadForm'

type Room = 'living' | 'bedroom' | 'kitchen-bath' | 'basement' | 'whole-home'
type Priority = 'durability' | 'aesthetics' | 'maintenance' | 'value'
type BudgetSqft = 'under4' | '4-7' | '7-11' | '11plus'
type StartWhen = 'asap' | '1-3' | '3-6' | 'exploring'

type ServiceValue = 'lvp-installation' | 'hardwood-installation' | 'laminate' | 'hardwood-refinishing'

type QuizResult = {
  productLabel: string
  serviceValue: ServiceValue
  learnMoreHref: string
  explanation: string
  pricePerSqFt: string
}

const STEPS = [
  {
    id: 1,
    question: 'What room are you flooring?',
    field: 'room' as const,
    options: [
      { value: 'living' as Room, label: 'Living Room' },
      { value: 'bedroom' as Room, label: 'Bedroom' },
      { value: 'kitchen-bath' as Room, label: 'Kitchen or Bathroom' },
      { value: 'basement' as Room, label: 'Basement' },
      { value: 'whole-home' as Room, label: 'Whole Home' },
    ],
  },
  {
    id: 2,
    question: 'What matters most to you?',
    field: 'priority' as const,
    options: [
      { value: 'durability' as Priority, label: 'Maximum Durability' },
      { value: 'aesthetics' as Priority, label: 'Visual Aesthetics' },
      { value: 'maintenance' as Priority, label: 'Easy Maintenance' },
      { value: 'value' as Priority, label: 'Best Value for Budget' },
    ],
  },
  {
    id: 3,
    question: "What's your approximate budget per sq ft?",
    field: 'budget' as const,
    options: [
      { value: 'under4' as BudgetSqft, label: 'Under $4' },
      { value: '4-7' as BudgetSqft, label: '$4–$7' },
      { value: '7-11' as BudgetSqft, label: '$7–$11' },
      { value: '11plus' as BudgetSqft, label: '$11+' },
    ],
  },
  {
    id: 4,
    question: 'When are you looking to start?',
    field: 'timeline' as const,
    options: [
      { value: 'asap' as StartWhen, label: 'As Soon As Possible' },
      { value: '1-3' as StartWhen, label: '1–3 Months' },
      { value: '3-6' as StartWhen, label: '3–6 Months' },
      { value: 'exploring' as StartWhen, label: 'Just Exploring' },
    ],
  },
]

const SERVICE_PAGES: Record<ServiceValue, string> = {
  'lvp-installation': '/services/luxury-vinyl-plank-installation-denver',
  'hardwood-installation': '/services/hardwood-floor-installation-denver',
  laminate: '/services/laminate-floor-installation-denver',
  'hardwood-refinishing': '/services/hardwood-floor-refinishing-denver',
}

function recommend(args: {
  room: Room
  priority: Priority
  budget: BudgetSqft
  timeline: StartWhen
}): QuizResult {
  const { room, priority, budget } = args
  const wetOrBelow = room === 'kitchen-bath' || room === 'basement'
  const highBudget = budget === '7-11' || budget === '11plus'
  const lowBudget = budget === 'under4' || budget === '4-7'

  if (wetOrBelow) {
    if (room === 'basement') {
      return {
        productLabel: 'Luxury Vinyl Plank (LVP)',
        serviceValue: 'lvp-installation',
        learnMoreHref: SERVICE_PAGES['lvp-installation'],
        explanation:
          'Basements benefit from a moisture-tolerant floor that will not warp like solid wood often does. LVP gives you realistic wood looks with strong wear layers and simpler cleanup after seasonal humidity swings.',
        pricePerSqFt: '$5–$11 installed (varies by product tier)',
      }
    }
    if (priority === 'durability' || priority === 'maintenance' || lowBudget) {
      return {
        productLabel: 'Luxury Vinyl Plank (LVP)',
        serviceValue: 'lvp-installation',
        learnMoreHref: SERVICE_PAGES['lvp-installation'],
        explanation:
          'Kitchens and baths see spills, splashes, and heavy foot traffic. LVP handles water far better than site-finished solid hardwood and stays forgiving on cleanup day after day.',
        pricePerSqFt: '$5–$11 installed (varies by product tier)',
      }
    }
    if (priority === 'aesthetics' && highBudget) {
      return {
        productLabel: 'Luxury Vinyl Plank (LVP)',
        serviceValue: 'lvp-installation',
        learnMoreHref: SERVICE_PAGES['lvp-installation'],
        explanation:
          'For wet areas, we still recommend a waterproof rigid core or high-quality LVP before wood. Premium LVP now offers stunning visuals and texture while meeting the practical demands of kitchens and baths.',
        pricePerSqFt: '$7–$13 installed for premium lines',
      }
    }
    return {
      productLabel: 'Luxury Vinyl Plank (LVP)',
      serviceValue: 'lvp-installation',
      learnMoreHref: SERVICE_PAGES['lvp-installation'],
      explanation:
        'Kitchens and bathrooms need a floor that shrugs off moisture and cleans up fast. LVP is the sweet spot for durability, comfort underfoot, and wood-look style in those rooms.',
      pricePerSqFt: '$5–$11 installed (varies by product tier)',
    }
  }

  if (
    (room === 'living' || room === 'bedroom' || room === 'whole-home') &&
    priority === 'aesthetics' &&
    highBudget
  ) {
    return {
      productLabel: 'Site-Finished Hardwood',
      serviceValue: 'hardwood-installation',
      learnMoreHref: SERVICE_PAGES['hardwood-installation'],
      explanation:
        'You prioritized looks and have room in the budget for a showpiece floor. Site-finished hardwood lets us customize stain and sheen on site so planks, transitions, and trim feel cohesive in main living spaces.',
      pricePerSqFt: '$9–$18 installed depending on species and prep',
    }
  }

  if (
    (room === 'whole-home' || room === 'living') &&
    priority === 'value' &&
    lowBudget
  ) {
    return {
      productLabel: 'Laminate Flooring',
      serviceValue: 'laminate',
      learnMoreHref: SERVICE_PAGES.laminate,
      explanation:
        'Covering a large area on a tighter per-square-foot budget usually points to laminate. Modern laminate offers strong scratch resistance and quick installs while keeping material costs predictable.',
      pricePerSqFt: '$3–$8 installed depending on AC rating and underlayment',
    }
  }

  if (priority === 'maintenance' || priority === 'durability') {
    return {
      productLabel: 'Luxury Vinyl Plank (LVP)',
      serviceValue: 'lvp-installation',
      learnMoreHref: SERVICE_PAGES['lvp-installation'],
      explanation:
        'When upkeep and toughness lead the list, LVP balances resilience with style. It stands up to pets, kids, and busy routines without the maintenance schedule of site-finished wood.',
      pricePerSqFt: '$5–$11 installed (varies by product tier)',
    }
  }

  if (room === 'bedroom' && lowBudget) {
    return {
      productLabel: 'Laminate Flooring',
      serviceValue: 'laminate',
      learnMoreHref: SERVICE_PAGES.laminate,
      explanation:
        'Bedrooms are lower-moisture spaces where laminate shines on budget. You get attractive visuals and a comfortable feel underfoot without stretching to hardwood pricing.',
      pricePerSqFt: '$3–$8 installed depending on product selection',
    }
  }

  if (priority === 'aesthetics' && lowBudget) {
    return {
      productLabel: 'Laminate or LVP',
      serviceValue: 'laminate',
      learnMoreHref: SERVICE_PAGES.laminate,
      explanation:
        'Strong aesthetics on a modest per-foot budget often means laminate or entry-to-mid LVP. Laminate skews more “plank authentic” at aggressive price points; we can confirm on site which fits your subfloor.',
      pricePerSqFt: '$4–$9 installed (broad range by material)',
    }
  }

  return {
    productLabel: 'Luxury Vinyl Plank (LVP)',
    serviceValue: 'lvp-installation',
    learnMoreHref: SERVICE_PAGES['lvp-installation'],
    explanation:
      'For a versatile default that works across most Denver homes, LVP offers water resistance, easy care, and fast installs. We can still steer you toward hardwood or laminate after seeing your space.',
    pricePerSqFt: '$5–$11 installed (varies by product tier)',
  }
}

type Answers = Partial<{
  room: Room
  priority: Priority
  budget: BudgetSqft
  timeline: StartWhen
}>

export function FloorQuiz() {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Answers>({})
  const [result, setResult] = useState<QuizResult | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!modalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [modalOpen])

  const progressPct = result ? 100 : ((step - 1) / 4) * 100

  function pick<K extends keyof Answers>(field: K, value: Answers[K]) {
    const next = { ...answers, [field]: value }
    setAnswers(next)
    if (step < 4) {
      setStep((s) => s + 1)
      return
    }
    const complete = next as Required<Answers>
    setResult(recommend(complete))
  }

  function restart() {
    setStep(1)
    setAnswers({})
    setResult(null)
  }

  const currentStepDef = STEPS[step - 1]

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm font-medium text-gray-600">
          <span>{result ? 'Your recommendation' : `Step ${step} of 4`}</span>
          {!result && <span>{Math.round(progressPct)}%</span>}
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-gray-100"
          role="progressbar"
          aria-valuenow={result ? 4 : step}
          aria-valuemin={1}
          aria-valuemax={4}
          aria-label="Quiz progress"
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${result ? 100 : (step / 4) * 100}%` }}
          />
        </div>
      </div>

      {!result && currentStepDef && (
        <>
          <h2 className="mb-6 text-xl font-bold text-gray-900 md:text-2xl">
            {currentStepDef.question}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {currentStepDef.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => pick(currentStepDef.field, opt.value)}
                className="rounded-xl border-2 border-gray-200 bg-gray-50/80 px-4 py-4 text-left text-base font-semibold text-gray-900 transition hover:border-primary hover:bg-primary/5 hover:text-primary active:scale-[0.99]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}

      {result && (
        <div className="space-y-5">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 md:p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Recommended product</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900 md:text-3xl">{result.productLabel}</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">{result.explanation}</p>
            <p className="mt-4 text-sm font-medium text-gray-600">
              Estimated installed range: <span className="text-gray-900">{result.pricePerSqFt}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-primary-600"
            >
              Get a Free Estimate for {result.productLabel} →
            </button>
            <Link
              href={result.learnMoreHref}
              className="inline-flex flex-1 items-center justify-center rounded-lg border-2 border-primary px-4 py-3 text-center text-sm font-bold text-primary transition hover:bg-primary/5"
            >
              Learn More About {result.productLabel}
            </Link>
          </div>
          <button
            type="button"
            onClick={restart}
            className="text-sm font-medium text-gray-500 underline-offset-2 hover:text-primary hover:underline"
          >
            Retake quiz
          </button>
        </div>
      )}

      {modalOpen && result && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="floor-quiz-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[min(90vh,640px)] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
              <h2 id="floor-quiz-modal-title" className="text-lg font-bold text-primary">
                Free estimate
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 pb-6">
              <HeroLeadForm
                key={result.serviceValue}
                formId="floor-quiz-lead"
                defaultService={result.serviceValue}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
