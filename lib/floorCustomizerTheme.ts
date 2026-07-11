import type { CSSProperties } from 'react'

/** Summit Flooring design tokens — use on layout root and on portaled modal wrapper so variables resolve. */
export const FLOOR_CUSTOMIZER_CSS_VARS = {
  '--bg-primary': '#FAFAF8',
  '--bg-card': '#FFFFFF',
  '--bg-highlight': '#F5F0E8',
  '--bg-dark': '#1A1A1A',
  '--text-primary': '#1A1A1A',
  '--text-muted': '#6B6560',
  '--text-light': '#FFFFFF',
  '--accent': '#8B7355',
  '--accent-light': '#C4A882',
  '--accent-hover': '#7A6347',
  '--border': '#E8E4DE',
  '--border-strong': '#C4A882',
  /* Legacy aliases used across existing step components */
  '--fc-background': '#FAFAF8',
  '--fc-foreground': '#1A1A1A',
  '--fc-accent': '#8B7355',
  '--fc-accent-light': '#C4A882',
  '--fc-border': '#E8E4DE',
  '--fc-muted': '#6B6560',
  '--fc-card': '#FFFFFF',
  '--fc-highlight': '#F5F0E8',
} as const

export function floorCustomizerInlineTheme(): CSSProperties {
  return FLOOR_CUSTOMIZER_CSS_VARS as unknown as CSSProperties
}
