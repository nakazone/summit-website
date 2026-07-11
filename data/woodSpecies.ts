export type WoodSpecies = {
  id: string
  name: string
  jankaHardness: number
  stability: 'low' | 'medium' | 'high'
  naturalColor: string
  grainPattern: 'subtle' | 'moderate' | 'pronounced'
  bestFor: string[]
  description: string
  imageSrc: string
  popularChoice?: boolean
}

export const woodSpecies: WoodSpecies[] = [
  {
    id: 'white-oak',
    name: 'White Oak',
    jankaHardness: 1360,
    stability: 'high',
    naturalColor: 'Light beige to pale brown with a cool gray undertone',
    grainPattern: 'moderate',
    bestFor: ['Modern & contemporary', 'Open-plan living', 'High-traffic homes'],
    description:
      "The most popular choice for site-finished floors. Tight grain, neutral tone, and exceptional stability make it ideal for Colorado's dry climate.",
    imageSrc: '/assets/woods/whiteOak.webp',
    popularChoice: true,
  },
  {
    id: 'red-oak',
    name: 'Red Oak',
    jankaHardness: 1290,
    stability: 'medium',
    naturalColor: 'Warm pinkish-brown with prominent grain patterns',
    grainPattern: 'pronounced',
    bestFor: ['Traditional homes', 'Classic interiors', 'Warm color schemes'],
    description:
      "America's most installed hardwood. Rich warm tone and pronounced grain create a timeless, welcoming feel.",
    imageSrc: '/assets/woods/redOak.webp',
    popularChoice: true,
  },
  {
    id: 'hickory',
    name: 'Hickory',
    jankaHardness: 1820,
    stability: 'medium',
    naturalColor: 'Cream to tan with dramatic dark streaks',
    grainPattern: 'pronounced',
    bestFor: ['Rustic & farmhouse', 'High-traffic areas', 'Pets & kids'],
    description:
      'Exceptionally hard and dramatic. Its bold grain and color variation create a statement floor that hides wear beautifully.',
    imageSrc: '/assets/woods/hickory.webp',
  },
  {
    id: 'american-cherry',
    name: 'American Cherry',
    jankaHardness: 950,
    stability: 'low',
    naturalColor: 'Light pinkish-brown that deepens to rich reddish-brown over time',
    grainPattern: 'subtle',
    bestFor: ['Formal living rooms', 'Dining rooms', 'Low-traffic spaces'],
    description:
      'Elegant and warm, Cherry is prized for how it transforms — deepening to a rich reddish-brown with light exposure over time.',
    imageSrc: '/assets/woods/americanCherry.webp',
  },
  {
    id: 'black-walnut',
    name: 'Black Walnut',
    jankaHardness: 1010,
    stability: 'medium',
    naturalColor: 'Deep chocolate brown with purple-gray undertones',
    grainPattern: 'moderate',
    bestFor: ['Luxury interiors', 'Contemporary homes', 'Statement rooms'],
    description:
      'The premium choice for dramatic, luxurious spaces. Its deep, rich tone pairs beautifully with light walls and modern furniture.',
    imageSrc: '/assets/woods/blackWalnut.webp',
  },
  {
    id: 'ash',
    name: 'Ash',
    jankaHardness: 1320,
    stability: 'high',
    naturalColor: 'Creamy white to light tan with subtle beige tones',
    grainPattern: 'pronounced',
    bestFor: ['Scandinavian style', 'Light & airy spaces', 'Modern interiors'],
    description:
      "Light, clean, and versatile. Ash's pale tone and strong grain make it ideal for Scandinavian and minimalist interiors.",
    imageSrc: '/assets/woods/ash.webp',
  },
  {
    id: 'australian-cypress',
    name: 'Australian Cypress',
    jankaHardness: 1375,
    stability: 'high',
    naturalColor: 'Honey gold to warm amber with occasional dark knots',
    grainPattern: 'subtle',
    bestFor: ['Warm interiors', 'Cottage style', 'Unique character'],
    description:
      'Warm golden hues with natural knots that add character. A distinctive choice that stands apart from common species.',
    imageSrc: '/assets/woods/australianCypess.webp',
  },
  {
    id: 'brazilian-cherry',
    name: 'Brazilian Cherry (Jatoba)',
    jankaHardness: 2350,
    stability: 'medium',
    naturalColor: 'Salmon to orange-red that deepens to dark reddish-brown',
    grainPattern: 'moderate',
    bestFor: ['Maximum durability', 'Bold statement floors', 'Active households'],
    description:
      'The hardest species we carry. Striking reddish tones and exceptional durability for homeowners who want the absolute best.',
    imageSrc: '/assets/woods/brazilianCherry.webp',
  },
]
