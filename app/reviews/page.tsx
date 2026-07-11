import { Metadata } from 'next'
import Image from 'next/image'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { getGoogleBusinessProfileUrl } from '@/lib/siteConfig'
import { fetchPlaceReviews } from '@/lib/googleReviews/fetchPlaceReviews'
import { reviewsPageFallbackReviews } from '@/data/reviewsPageFallback'
import { Star, ExternalLink } from 'lucide-react'
import { GoogleReviewsRatingSummary } from '@/components/GoogleReviewsRatingSummary'

type ReviewCard = {
  author_name: string
  rating: number
  relative_time_description: string
  text: string
  profile_photo_url?: string
}

export const metadata: Metadata = generateSEOMetadata({
  title: 'Google Reviews',
  description: 'Read our Google reviews from real customers. See why homeowners choose Summit Flooring for hardwood and flooring in Denver and the metro area.',
  keywords: ['Google reviews', 'flooring reviews', 'Summit Flooring reviews', 'Denver flooring'],
})

/** Always fetch fresh Places data at request time (Vercel env), not from static build output. */
export const dynamic = 'force-dynamic'

export default async function ReviewsPage() {
  const data = await fetchPlaceReviews()
  const googleReviews = data.reviews ?? []
  const liveSynced = data.liveReviewsSynced
  const displayReviews: ReviewCard[] = liveSynced
    ? googleReviews.map((r) => ({
        author_name: r.author_name,
        rating: r.rating,
        relative_time_description: r.relative_time_description,
        text: r.text,
        profile_photo_url: r.profile_photo_url,
      }))
    : reviewsPageFallbackReviews.map((r) => ({ ...r }))
  const rating = data.rating
  const total = data.user_ratings_total
  const googleReviewsUrl = getGoogleBusinessProfileUrl()

  return (
    <div className="bg-white">
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4">
            Google Reviews
          </h1>
          <p className="text-xl text-text-light max-w-3xl">
            See what our customers say about us on Google. Real reviews from real homeowners.
          </p>
          <div className="mt-8 flex w-full max-w-2xl flex-col items-start gap-3">
            <GoogleReviewsRatingSummary
              averageRating={rating ?? null}
              totalReviews={total ?? null}
            />
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-primary-600 sm:text-sm"
            >
              View all reviews on Google
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">
            {liveSynced ? 'Recent reviews from Google' : 'What clients say about our work'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayReviews.map((review, index) => (
              <article
                key={`${review.author_name}-${index}`}
                className="bg-gray-50 rounded-lg p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  {review.profile_photo_url ? (
                    <Image
                      src={review.profile_photo_url}
                      alt=""
                      width={48}
                      height={48}
                      unoptimized
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold text-lg">
                        {review.author_name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-gray-900">{review.author_name}</div>
                    <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < review.rating ? 'fill-secondary text-secondary' : 'text-gray-200'
                          }`}
                          aria-hidden
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic whitespace-pre-line">
                  &ldquo;{review.text}&rdquo;
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Read more on Google
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
