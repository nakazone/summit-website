/**
 * Approximate centroids for Colorado cities (map + seed).
 * Canonical coords for service-area slugs come from `serviceAreaMapPins`.
 */
import { serviceAreaMapPins } from './serviceAreaMapPins'

const fromServiceAreas = Object.fromEntries(
  serviceAreaMapPins.map((p) => [p.slug, [p.latitude, p.longitude] as [number, number]])
)

/** Slugs used elsewhere (portfolio, legacy) that are not on the main service-area map list */
const legacyCityCoordinates: Record<string, [number, number]> = {
  larkspur: [39.2286, -104.8864],
  columbine: [39.5878, -104.9372],
  'ponderosa-park': [39.4083, -104.65],
  'perry-park': [39.2567, -104.9217],
  louviers: [39.4783, -105.0042],
  elbert: [39.2197, -104.5372],
  fountain: [38.6822, -104.7008],
  grendale: [39.7047, -104.9333],
  niwot: [40.1039, -105.1703],
  monument: [39.0917, -104.8728],
  meridian: [39.5397, -105.1392],
  valmont: [40.0383, -105.2042],
  'the-pinery': [39.4553, -104.7342],
  superior: [39.9528, -105.1686],
  'roxborough-park': [39.4733, -105.0853],
}

/** slug -> [latitude, longitude] */
export const cityCoordinates: Record<string, [number, number]> = {
  ...legacyCityCoordinates,
  ...fromServiceAreas,
}
