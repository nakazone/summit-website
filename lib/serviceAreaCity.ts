import type { City } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import {
  SERVICE_AREA_STATE,
  serviceAreaMapPins,
} from '@/data/serviceAreaMapPins'
import { services } from '@/data/services'
import { menuServices } from '@/data/menuServices'

/** Shape the service-area city page needs (Prisma City–compatible fields we use). */
export type ServiceAreaCityView = {
  id: string
  name: string
  slug: string
  state: string
  zipCode: string | null
  neighborhoods: string
  description: string | null
  localContent: string | null
  metaTitle: string | null
  metaDescription: string | null
  keywords: string | null
  latitude: number | null
  longitude: number | null
  published: boolean
}

function pinToCityView(pin: (typeof serviceAreaMapPins)[number]): ServiceAreaCityView {
  return {
    id: `static:${pin.slug}`,
    name: pin.name,
    slug: pin.slug,
    state: SERVICE_AREA_STATE,
    zipCode: null,
    neighborhoods: '[]',
    description: null,
    localContent: null,
    metaTitle: null,
    metaDescription: null,
    keywords: null,
    latitude: pin.latitude,
    longitude: pin.longitude,
    published: true,
  }
}

function dbToView(row: City, pin?: (typeof serviceAreaMapPins)[number]): ServiceAreaCityView {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    state: row.state,
    zipCode: row.zipCode,
    neighborhoods: row.neighborhoods,
    description: row.description,
    localContent: row.localContent,
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    keywords: row.keywords,
    latitude: row.latitude ?? pin?.latitude ?? null,
    longitude: row.longitude ?? pin?.longitude ?? null,
    published: row.published,
  }
}

/**
 * Resolves a public service-area city: prefer published Prisma row; else canonical map pin
 * (so pages work if the DB is down, seed was not run, or a city was unpublished by mistake).
 */
export async function getServiceAreaCityView(slug: string): Promise<ServiceAreaCityView | null> {
  const pin = serviceAreaMapPins.find((p) => p.slug === slug)
  try {
    const row = await prisma.city.findUnique({ where: { slug } })
    if (row?.published) {
      return dbToView(row, pin)
    }
    if (pin) {
      return pinToCityView(pin)
    }
    return null
  } catch {
    if (pin) {
      return pinToCityView(pin)
    }
    return null
  }
}

export type ServiceLinkRow = { slug: string; name: string; shortDescription: string }

/** Published services from DB, or a static list if Prisma fails (e.g. cold start / connection). */
export async function getServiceLinksForCityPages(): Promise<ServiceLinkRow[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { published: true },
      orderBy: { name: 'asc' },
      select: { slug: true, name: true, shortDescription: true },
    })
    if (rows.length > 0) {
      return rows
    }
  } catch {
    // fall through to static
  }

  const fromData: ServiceLinkRow[] = services.map((s) => ({
    slug: s.slug,
    name: s.name,
    shortDescription: s.shortDescription,
  }))
  const seen = new Set(fromData.map((s) => s.slug))
  for (const m of menuServices) {
    const slug = m.href.replace(/^\/services\//, '')
    if (seen.has(slug)) continue
    seen.add(slug)
    fromData.push({
      slug,
      name: m.name,
      shortDescription: m.shortDescription,
    })
  }
  fromData.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return fromData
}

export function getServiceAreaStaticSlugs(): { slug: string }[] {
  return serviceAreaMapPins.map((p) => ({ slug: p.slug }))
}
