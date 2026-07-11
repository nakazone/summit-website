'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GOOGLE_BUSINESS_RATING_DISPLAY } from '@/lib/siteConfig'

export type GoogleReviewsRatingSummaryProps = {
  /** Average 1–5 from Place Details; omitted or null uses site fallback. */
  averageRating?: number | null
  /** Total reviews from Place Details; omitted or null uses site fallback label. */
  totalReviews?: number | null
  className?: string
}

function starCountFromAverage(average: number): number {
  const clamped = Math.min(5, Math.max(0, average))
  return Math.round(clamped)
}

function reviewsOnGoogleLine(totalReviews: number | null, fallbackLabel: string): string {
  if (totalReviews != null && totalReviews >= 0) {
    return `${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'} on Google`
  }
  return `${fallbackLabel} reviews on Google`
}

export function GoogleReviewsRatingSummary({
  averageRating,
  totalReviews,
  className,
}: GoogleReviewsRatingSummaryProps) {
  const hasLiveAvg =
    averageRating != null && !Number.isNaN(averageRating) && averageRating > 0
  const avg = hasLiveAvg
    ? Math.min(5, Math.max(0, averageRating as number))
    : GOOGLE_BUSINESS_RATING_DISPLAY.averageRating

  const hasLiveTotal = totalReviews != null && totalReviews >= 0
  const stars = starCountFromAverage(avg)
  /** Compact row; colors match Testimonials (`fill-secondary`). */
  const starIconClass = 'h-3.5 w-3.5'

  const line = reviewsOnGoogleLine(
    hasLiveTotal ? (totalReviews as number) : null,
    GOOGLE_BUSINESS_RATING_DISPLAY.reviewCountLabel,
  )

  return (
    <div
      className={cn(
        'flex w-full max-w-2xl flex-nowrap items-center gap-1.5 overflow-x-auto rounded border border-primary/20 bg-primary/5 px-2.5 py-1.5 shadow-sm sm:gap-2.5 sm:px-3 sm:py-2',
        className,
      )}
      role="img"
      aria-label={`${avg.toFixed(1)} out of 5 stars on Google. ${line}`}
    >
      <div className="flex shrink-0 gap-px" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(
              starIconClass,
              i < stars ? 'fill-secondary text-secondary' : 'text-gray-200',
            )}
          />
        ))}
      </div>
      <p className="shrink-0 tabular-nums text-base font-bold leading-none tracking-tight text-gray-900 sm:text-lg">
        {avg.toFixed(1)}
        <span className="text-[10px] font-semibold text-gray-500 sm:text-xs"> /5</span>
      </p>
      <p className="shrink-0 whitespace-nowrap text-[11px] font-medium leading-tight text-gray-800 sm:text-xs">
        {line}
      </p>
      <p className="ml-auto shrink-0 text-[10px] font-semibold uppercase leading-tight tracking-wide text-primary sm:text-[11px]">
        Google Reviews
      </p>
    </div>
  )
}
