/**
 * Static data for /locations/[city] SEO pages (Denver metro).
 */

export type CityData = {
  name: string
  county: string
  description: string
  lat: number
  lng: number
  zipCodes: string[]
}

export const LOCATION_CITY_SLUGS = [
  'denver',
  'aurora',
  'lakewood',
  'arvada',
  'westminster',
  'englewood',
  'littleton',
  'centennial',
  'parker',
  'highlands-ranch',
] as const

export type LocationCitySlug = (typeof LOCATION_CITY_SLUGS)[number]

export const LOCATION_DATA: Record<LocationCitySlug, CityData> = {
  denver: {
    name: 'Denver',
    county: 'Denver County',
    description:
      'Denver homeowners often balance historic charm with modern durability—especially in older neighborhoods where subfloors, stairs, and sun exposure affect wood movement. Summit Flooring installs and refinishes hardwood, LVP, and laminate across the city with prep-first standards that hold up to Colorado’s dry air and seasonal shifts.',
    lat: 39.7392,
    lng: -104.9903,
    zipCodes: ['80202', '80203', '80204', '80205', '80206', '80207', '80209', '80210', '80211', '80218', '80220', '80222', '80223', '80224', '80230', '80231', '80246', '80247'],
  },
  aurora: {
    name: 'Aurora',
    county: 'Arapahoe & Adams counties',
    description:
      'Aurora’s mix of established ranches and newer builds means flooring projects range from whole-home hardwood to rental-ready LVP. We help families and investors choose materials that match traffic, pets, and maintenance preferences while keeping transitions and trim details clean.',
    lat: 39.7294,
    lng: -104.8319,
    zipCodes: ['80010', '80011', '80012', '80013', '80014', '80015', '80016', '80017', '80018', '80019', '80045'],
  },
  lakewood: {
    name: 'Lakewood',
    county: 'Jefferson County',
    description:
      'Lakewood properties often see heavy daily use from kids, pets, and entertaining—making finish durability and subfloor prep especially important. We install and refinish floors with realistic timelines and clear scopes, whether you’re updating a mid-century ranch or a newer two-story near the foothills.',
    lat: 39.7047,
    lng: -105.0814,
    zipCodes: ['80214', '80215', '80226', '80227', '80228', '80232', '80235', '80401'],
  },
  arvada: {
    name: 'Arvada',
    county: 'Jefferson County',
    description:
      'From Olde Town charm to newer developments, Arvada homes benefit from flooring choices that handle Colorado dryness and real-life wear. Summit Flooring provides hardwood refinishing, installation, and waterproof-friendly options like LVP for kitchens, basements, and busy entries.',
    lat: 39.8028,
    lng: -105.0875,
    zipCodes: ['80002', '80003', '80004', '80005', '80007'],
  },
  westminster: {
    name: 'Westminster',
    county: 'Adams & Jefferson counties',
    description:
      'Westminster projects frequently combine open-concept living with high-traffic entries. We focus on layout direction, flush transitions, and moisture-smart product selection—especially when kitchens, baths, and basements are part of the same remodel scope.',
    lat: 39.8367,
    lng: -105.0372,
    zipCodes: ['80020', '80021', '80023', '80031', '80234'],
  },
  englewood: {
    name: 'Englewood',
    county: 'Arapahoe County',
    description:
      'Englewood homeowners often want upgrades that feel timeless for resale while still fitting a practical budget. We help compare hardwood, LVP, and laminate honestly, then deliver installs with tight details at stairs, doorways, and existing trim.',
    lat: 39.6478,
    lng: -104.9878,
    zipCodes: ['80110', '80111', '80112', '80113', '80121', '80150'],
  },
  littleton: {
    name: 'Littleton',
    county: 'Arapahoe, Jefferson & Douglas counties',
    description:
      'Littleton’s variety of home ages means we regularly address squeaky subfloors, prior DIY work, and stain matching during refinishing. Whether you want site-finished character or a durable LVP kitchen, we plan the job so the finished floor looks intentional end-to-end.',
    lat: 39.6133,
    lng: -105.0166,
    zipCodes: ['80120', '80122', '80123', '80125', '80126', '80127', '80128', '80129', '80130'],
  },
  centennial: {
    name: 'Centennial',
    county: 'Arapahoe County',
    description:
      'Centennial homes often prioritize family-friendly durability and clean, modern lines. We install and refinish flooring with careful protection of adjacent surfaces and clear communication about cure times—so your household can plan around the project confidently.',
    lat: 39.5807,
    lng: -104.8772,
    zipCodes: ['80015', '80016', '80112', '80121', '80122'],
  },
  parker: {
    name: 'Parker',
    county: 'Douglas County',
    description:
      'Parker’s newer construction still benefits from expert installation: flat subfloors, smart transitions, and finishes suited to bright, open floor plans. We support whole-home material plans—including stairs—so color and sheen stay cohesive from the entry to the upper level.',
    lat: 39.5186,
    lng: -104.7614,
    zipCodes: ['80134', '80138'],
  },
  'highlands-ranch': {
    name: 'Highlands Ranch',
    county: 'Douglas County',
    description:
      'Highlands Ranch properties often combine busy family routines with entertaining spaces that need floors that clean easily and photograph well. Summit Flooring helps you choose systems that match your lifestyle, then executes installs with detail work that holds up around pets, kids, and seasonal messes.',
    lat: 39.5539,
    lng: -104.9698,
    zipCodes: ['80126', '80129', '80130'],
  },
}
