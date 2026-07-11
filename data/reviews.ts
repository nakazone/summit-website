export type Review = {
  id: string
  name: string
  rating: number
  text: string
  date: string
  source: 'google' | 'yelp'
  projectType?: string
}

/** Home and marketing sections — full text from public Google reviews (customer posts only). */
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Peter',
    rating: 5,
    text: "Michael and his crew are real pros! We highly recommend them! We had a pretty complicated job where we were trying to match darker oak hardwood floors to the color of an existing LVF that was on the stairs. They did it! The house looks like a totally different house, the floors look incredible. Couple of other notes about the job: 1. They delivered within the expected timeframe. 2. Michael was on top of responding to texts regarding any questions we had. 3. His guys did a sample of 4 different colors right under the stairs for us to choose from- making the decision process so much easier! Thank you very much Michael and crew! We are so grateful for your diligence and hard work!",
    date: '2025-11-18',
    source: 'google',
    projectType: 'Hardwood + LVP match',
  },
  {
    id: 'r2',
    name: "Michael O'CONNOR",
    rating: 5,
    text: 'Summit Flooring (owners Everton & Michael) provided exceptional service. Their team was highly professional, punctual, and thorough in every aspect of the job. The quality of their workmanship was outstanding, and their pricing was both transparent and fair. I was particularly impressed with their attention to detail and commitment to excellence. I would confidently recommend Summit Flooring to anyone seeking superior flooring services.',
    date: '2025-11-10',
    source: 'google',
    projectType: 'Full service',
  },
  {
    id: 'r3',
    name: 'Joseph Leonard',
    rating: 5,
    text: "From start to finish, Summit Flooring are the best at what they do! They are passionate at what they do, and are the utmost professional in their approach. If I could give anyone thinking of refinishing their hardwood floors some advice, it would be to use Summit Flooring!\nYou will not be disappointed.\nEverton Cyreli knows what he's talking about! He pointed out all that was wrong with our floors and what he will do to make them beautiful again!",
    date: '2025-10-22',
    source: 'google',
    projectType: 'Hardwood refinishing',
  },
  {
    id: 'r4',
    name: 'Tom Strudwick',
    rating: 5,
    text: 'Michael and Everton were super nice to work with and very professional - we had the bamboo floor refinished in our new home and are really happy with how it turned out! We love the natural stain and the process was easy, we just sat back and let Michael and his team get on with it!',
    date: '2025-11-05',
    source: 'google',
    projectType: 'Bamboo refinishing',
  },
  {
    id: 'r5',
    name: 'Nicholas Houck',
    rating: 5,
    text: 'Great experience with Summit Flooring! Everything went smoothly from initial consultation, to setup, to final coats. Management team was very responsive to questions, crew that did the work did a great job throughout, including the protective sheeting, getting damaged floor parts looking new, and making the floors look great again! Highly recommend.',
    date: '2025-10-28',
    source: 'google',
    projectType: 'Refinishing',
  },
  {
    id: 'r6',
    name: 'Cade Garcia',
    rating: 5,
    text: 'Summit Flooring did an amazing job on our hardwood floor refinishing for our first home! We picked Weathered oak with a matte finish it looks great!',
    date: '2025-11-12',
    source: 'google',
    projectType: 'Weathered Oak refinish',
  },
]
