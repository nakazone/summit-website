export type WoodGrade = {
  id: string
  name: string
  tagline: string
  description: string
  characteristics: string[]
  priceIndicator: 1 | 2 | 3
  imageSrc: string
}

export const woodGrades: WoodGrade[] = [
  {
    id: 'select-better',
    name: 'Select & Better',
    tagline: 'Clean, uniform, minimal variation',
    description:
      'The most refined grade available. Select & Better uses only boards with minimal natural markings, producing a smooth, consistent look throughout the entire floor.',
    characteristics: [
      'Minimal knots, holes, or mineral streaks',
      'Uniform color across boards',
      'Longer, consistent board lengths',
      'Best for modern, clean, or contemporary interiors',
    ],
    priceIndicator: 3,
    imageSrc: '/assets/woods/selectAndBetter.webp',
  },
  {
    id: 'euro-character',
    name: 'Euro Character',
    tagline: 'Slightly more character than Select',
    description:
      'Euro Character allows for slightly longer planks and a broader range of natural coloring than Select & Better, while still maintaining a refined, polished appearance.',
    characteristics: [
      'Broader color range than Select',
      'Allows for longer plank lengths',
      'Minimal knots or holes',
      'Popular for transitional-style interiors',
    ],
    priceIndicator: 3,
    imageSrc: '/assets/woods/euroCharacter.webp',
  },
  {
    id: 'number-1-common',
    name: '#1 Common',
    tagline: 'Natural variation with character',
    description:
      '#1 Common embraces the natural personality of the wood — with varied color tones, occasional knots, and mixed board lengths that give the floor warmth and individuality.',
    characteristics: [
      'Wider range of light and dark boards',
      'Some knots and small holes',
      'Varying board lengths',
      'Suits traditional, rustic, and transitional homes',
    ],
    priceIndicator: 2,
    imageSrc: '/assets/woods/number1.webp',
  },
  {
    id: 'number-2-common',
    name: '#2 Common',
    tagline: 'Maximum character and rustic appeal',
    description:
      "#2 Common is the most rustic grade, showcasing the full range of nature's markings — visible mineral streaks, larger knots, wormholes, and dramatic color variation.",
    characteristics: [
      'High color variation between boards',
      'Visible mineral streaks and knots',
      'Wormholes and natural imperfections',
      'Best for rustic, farmhouse, or cabin-style interiors',
    ],
    priceIndicator: 1,
    imageSrc: '/assets/woods/number2.webp',
  },
]
