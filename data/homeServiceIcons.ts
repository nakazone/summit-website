import type { LucideIcon } from 'lucide-react'
import {
  Sparkles,
  PanelTop,
  Droplets,
  UnfoldHorizontal,
  Paintbrush,
  ScanLine,
  ArrowUpNarrowWide,
} from 'lucide-react'

/** Service slug ? icon for homepage Services grid (matches menuServices hrefs). */
export const homeServiceIcons: Record<string, LucideIcon> = {
  'hardwood-refinishing': Sparkles,
  'hardwood-installation': PanelTop,
  'water-damage-services': Droplets,
  'extend-existing-hardwood': UnfoldHorizontal,
  'screen-and-coat': Paintbrush,
  'self-leveling': ScanLine,
  stairs: ArrowUpNarrowWide,
}

export function getHomeServiceIcon(slug: string): LucideIcon {
  return homeServiceIcons[slug] ?? PanelTop
}
