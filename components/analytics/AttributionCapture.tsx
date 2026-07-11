'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import {
  mergeAttribution,
  parseAttributionFromSearch,
  readStoredAttribution,
  writeStoredAttribution,
} from '@/lib/attribution'

/** Merges UTM / gclid / fbclid from the URL into sessionStorage on each navigation. */
export function AttributionCapture() {
  const pathname = usePathname()

  useEffect(() => {
    const fromUrl = parseAttributionFromSearch(
      typeof window !== 'undefined' ? window.location.search : ''
    )
    if (Object.values(fromUrl).every((v) => v == null || v === '')) return
    const prev = readStoredAttribution()
    writeStoredAttribution(mergeAttribution(prev, fromUrl))
  }, [pathname])

  return null
}
