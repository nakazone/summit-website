'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Star } from 'lucide-react'
import { REVIEWS, type Review } from '@/data/reviews'
import { getGoogleBusinessProfileUrl } from '@/lib/siteConfig'
import { GoogleReviewsRatingSummary } from '@/components/GoogleReviewsRatingSummary'

const GOOGLE_URL = getGoogleBusinessProfileUrl()

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  const a = parts[0]?.[0] ?? ''
  const b = parts.length > 1 ? parts[parts.length - 1][0] : parts[0]?.[1] ?? ''
  return (a + b).toUpperCase()
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? 'fill-secondary text-secondary' : 'text-gray-200'}`}
          aria-hidden
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
          aria-hidden
        >
          {initials(review.name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-gray-900">{review.name}</h3>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                review.source === 'google'
                  ? 'bg-blue-50 text-blue-800'
                  : 'bg-red-50 text-red-800'
              }`}
            >
              {review.source === 'google' ? 'Google' : 'Yelp'}
            </span>
          </div>
          <div className="mt-1">
            <StarRow rating={review.rating} />
          </div>
          {review.projectType && (
            <p className="mt-1 text-xs text-gray-500">{review.projectType}</p>
          )}
        </div>
      </div>
      <p
        className={`mt-3 text-sm leading-relaxed text-gray-700 whitespace-pre-line ${expanded ? '' : 'line-clamp-3'}`}
      >
        {review.text}
      </p>
      {review.text.length > 140 && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-2 self-start text-sm font-semibold text-primary hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </article>
  )
}

export function ReviewsSection({ sectionTitle }: { sectionTitle?: string }) {
  const displayReviews = REVIEWS.slice(0, 6)
  const heading = sectionTitle ?? 'Customer reviews'

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="reviews-heading">
      <h2
        id="reviews-heading"
        className={
          sectionTitle
            ? 'mb-10 text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl'
            : 'sr-only'
        }
      >
        {heading}
      </h2>

      <div className="mb-10 flex w-full max-w-2xl flex-col items-start gap-3">
        <GoogleReviewsRatingSummary />
        <Link
          href={GOOGLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-primary-600 sm:text-sm"
        >
          View on Google Business Profile
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayReviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href={GOOGLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-bold text-primary hover:underline"
        >
          See all reviews on Google →
        </Link>
      </div>
    </section>
  )
}
