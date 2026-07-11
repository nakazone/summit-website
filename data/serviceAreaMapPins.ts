/**
 * Canonical service-area locations shown on /service-areas map (and matching sidebar list).
 * Coordinates are approximate centroids (Colorado).
 */

export type ServiceAreaMapPin = {
  name: string
  /** Matches Prisma City.slug when the city is seeded */
  slug: string
  latitude: number
  longitude: number
}

export const SERVICE_AREA_STATE = 'CO' as const

/** Order matches client-provided list; sidebar sorts by name. */
export const serviceAreaMapPins: ServiceAreaMapPin[] = [
  { name: 'Denver', slug: 'denver', latitude: 39.7392, longitude: -104.9903 },
  { name: 'Glendale', slug: 'glendale', latitude: 39.7047, longitude: -104.9397 },
  { name: 'Edgewater', slug: 'edgewater', latitude: 39.7536, longitude: -105.0644 },
  { name: 'Sheridan', slug: 'sheridan', latitude: 39.6469, longitude: -105.0253 },
  { name: 'Lakewood', slug: 'lakewood', latitude: 39.7047, longitude: -105.0814 },
  { name: 'Wheat Ridge', slug: 'wheat-ridge', latitude: 39.7661, longitude: -105.0772 },
  { name: 'Arvada', slug: 'arvada', latitude: 39.8028, longitude: -105.0875 },
  { name: 'Golden', slug: 'golden', latitude: 39.7555, longitude: -105.2211 },
  { name: 'Morrison', slug: 'morrison', latitude: 39.6536, longitude: -105.1911 },
  { name: 'Evergreen', slug: 'evergreen', latitude: 39.6333, longitude: -105.3167 },
  { name: 'Conifer', slug: 'conifer', latitude: 39.5211, longitude: -105.3053 },
  { name: 'Idaho Springs', slug: 'idaho-springs', latitude: 39.7425, longitude: -105.5136 },
  { name: 'Westminster', slug: 'westminster', latitude: 39.8367, longitude: -105.0372 },
  { name: 'Thornton', slug: 'thornton', latitude: 39.868, longitude: -104.9719 },
  { name: 'Northglenn', slug: 'northglenn', latitude: 39.8961, longitude: -104.9814 },
  { name: 'Broomfield', slug: 'broomfield', latitude: 39.9205, longitude: -105.0867 },
  { name: 'Brighton', slug: 'brighton', latitude: 39.9853, longitude: -104.8205 },
  { name: 'Erie', slug: 'erie', latitude: 40.0502, longitude: -105.05 },
  { name: 'Lafayette', slug: 'lafayette', latitude: 39.9936, longitude: -105.0897 },
  { name: 'Louisville', slug: 'louisville', latitude: 39.9778, longitude: -105.132 },
  { name: 'Boulder', slug: 'boulder', latitude: 40.015, longitude: -105.2705 },
  { name: 'Longmont', slug: 'longmont', latitude: 40.1672, longitude: -105.1019 },
  { name: 'Firestone', slug: 'firestone', latitude: 40.1125, longitude: -104.9366 },
  { name: 'Frederick', slug: 'frederick', latitude: 40.0992, longitude: -104.9372 },
  { name: 'Dacono', slug: 'dacono', latitude: 40.0847, longitude: -104.9392 },
  { name: 'Aurora', slug: 'aurora', latitude: 39.7294, longitude: -104.8319 },
  { name: 'Commerce City', slug: 'commerce-city', latitude: 39.8083, longitude: -104.9339 },
  { name: 'Henderson', slug: 'henderson', latitude: 39.8697, longitude: -104.8672 },
  { name: 'Watkins', slug: 'watkins', latitude: 39.745, longitude: -104.5992 },
  { name: 'Bennett', slug: 'bennett', latitude: 39.7589, longitude: -104.4274 },
  { name: 'Strasburg', slug: 'strasburg', latitude: 39.7383, longitude: -104.3233 },
  { name: 'Byers', slug: 'byers', latitude: 39.7083, longitude: -104.1108 },
  { name: 'Englewood', slug: 'englewood', latitude: 39.6478, longitude: -104.9878 },
  { name: 'Littleton', slug: 'littleton', latitude: 39.6133, longitude: -105.0167 },
  { name: 'Centennial', slug: 'centennial', latitude: 39.5807, longitude: -104.8772 },
  { name: 'Greenwood Village', slug: 'greenwood-village', latitude: 39.6172, longitude: -104.9508 },
  { name: 'Cherry Hills Village', slug: 'cherry-hills-village', latitude: 39.6419, longitude: -104.9597 },
  { name: 'Highlands Ranch', slug: 'highlands-ranch', latitude: 39.5481, longitude: -104.9739 },
  { name: 'Lone Tree', slug: 'lone-tree', latitude: 39.5517, longitude: -104.8863 },
  { name: 'Parker', slug: 'parker', latitude: 39.5186, longitude: -104.7613 },
  { name: 'Castle Pines', slug: 'castle-pines', latitude: 39.4583, longitude: -104.895 },
  { name: 'Castle Rock', slug: 'castle-rock', latitude: 39.3722, longitude: -104.8589 },
  { name: 'Franktown', slug: 'franktown', latitude: 39.3911, longitude: -104.7522 },
  { name: 'Elizabeth', slug: 'elizabeth', latitude: 39.3603, longitude: -104.5969 },
  { name: 'Sedalia', slug: 'sedalia', latitude: 39.4394, longitude: -104.9603 },
]

export function serviceAreaPinsSortedByName(): ServiceAreaMapPin[] {
  return [...serviceAreaMapPins].sort((a, b) => a.name.localeCompare(b.name, 'en'))
}
