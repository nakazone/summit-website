import { NextResponse } from 'next/server'
import { fetchPlaceReviews } from '@/lib/googleReviews/fetchPlaceReviews'

export type { GoogleReview, GoogleReviewsResponse } from '@/lib/googleReviews/fetchPlaceReviews'

export const dynamic = 'force-dynamic'

/**
 * JSON proxy for Google Places review payload (same shape as `fetchPlaceReviews`).
 * Prefer calling `fetchPlaceReviews` from server components to avoid an extra HTTP hop.
 */
export async function GET() {
  const data = await fetchPlaceReviews()
  return NextResponse.json(data)
}
