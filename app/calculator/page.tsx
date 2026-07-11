import Link from 'next/link'
import { CostEstimator } from '@/components/CostEstimator'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata = generateSEOMetadata({
  title: 'Flooring Cost Calculator | Denver | Summit Flooring',
  description:
    'Ballpark your hardwood, LVP, or refinishing project in the Denver metro. Quick questions, instant rough range—then call or book a free in-home estimate.',
  keywords: [
    'flooring cost estimate Denver',
    'hardwood refinishing cost calculator',
    'LVP installation cost Colorado',
  ],
  canonical: '/calculator',
  useTitleAndDescriptionAsFull: true,
})

export default function CalculatorPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-gray-100 bg-gradient-to-b from-primary-50/80 to-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600 mb-2">
            Denver metro · instant ballpark
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4 text-balance">
            Flooring cost calculator
          </h1>
          <p className="text-lg sm:text-xl text-text-light">
            Get a rough range before you call—not a binding quote. For an exact scope and price,{' '}
            <Link href="/free-estimate" className="font-semibold text-primary hover:underline">
              request a free estimate
            </Link>
            .
          </p>
          <p className="mt-4 text-base text-text-light">
            <Link href="/floor-customizer" className="font-semibold text-primary hover:underline">
              Already know your wood? Customize it first →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <CostEstimator />
        </div>
      </section>
    </div>
  )
}
