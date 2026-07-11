/**
 * Shown when Google Places API is not configured or returns no review text,
 * so /reviews is never an empty page. Full customer text from public Google reviews.
 */

export type FallbackReview = {
  author_name: string
  rating: number
  relative_time_description: string
  text: string
}

export const reviewsPageFallbackReviews: FallbackReview[] = [
  {
    author_name: 'Peter',
    rating: 5,
    relative_time_description: '',
    text: "Michael and his crew are real pros! We highly recommend them! We had a pretty complicated job where we were trying to match darker oak hardwood floors to the color of an existing LVF that was on the stairs. They did it! The house looks like a totally different house, the floors look incredible. Couple of other notes about the job: 1. They delivered within the expected timeframe. 2. Michael was on top of responding to texts regarding any questions we had. 3. His guys did a sample of 4 different colors right under the stairs for us to choose from- making the decision process so much easier! Thank you very much Michael and crew! We are so grateful for your diligence and hard work!",
  },
  {
    author_name: "Michael O'CONNOR",
    rating: 5,
    relative_time_description: '',
    text: 'Summit Flooring (owners Everton & Michael) provided exceptional service. Their team was highly professional, punctual, and thorough in every aspect of the job. The quality of their workmanship was outstanding, and their pricing was both transparent and fair. I was particularly impressed with their attention to detail and commitment to excellence. I would confidently recommend Summit Flooring to anyone seeking superior flooring services.',
  },
  {
    author_name: 'Joseph Leonard',
    rating: 5,
    relative_time_description: '',
    text: "From start to finish, Summit Flooring are the best at what they do! They are passionate at what they do, and are the utmost professional in their approach. If I could give anyone thinking of refinishing their hardwood floors some advice, it would be to use Summit Flooring!\nYou will not be disappointed.\nEverton Cyreli knows what he's talking about! He pointed out all that was wrong with our floors and what he will do to make them beautiful again!",
  },
  {
    author_name: 'Tom Strudwick',
    rating: 5,
    relative_time_description: '',
    text: 'Michael and Everton were super nice to work with and very professional - we had the bamboo floor refinished in our new home and are really happy with how it turned out! We love the natural stain and the process was easy, we just sat back and let Michael and his team get on with it!',
  },
  {
    author_name: 'Nicholas Houck',
    rating: 5,
    relative_time_description: '',
    text: 'Great experience with Summit Flooring! Everything went smoothly from initial consultation, to setup, to final coats. Management team was very responsive to questions, crew that did the work did a great job throughout, including the protective sheeting, getting damaged floor parts looking new, and making the floors look great again! Highly recommend.',
  },
  {
    author_name: 'Cade Garcia',
    rating: 5,
    relative_time_description: '',
    text: 'Summit Flooring did an amazing job on our hardwood floor refinishing for our first home! We picked Weathered oak with a matte finish it looks great!',
  },
]
