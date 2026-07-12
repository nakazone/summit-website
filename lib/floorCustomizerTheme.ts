import type { CSSProperties } from 'react'

/** Summit Flooring design tokens — use on layout root and on portaled modal wrapper so variables resolve. */
export const FLOOR_CUSTOMIZER_CSS_VARS = {
  '--bg-primary': '#FAFAF8',
  '--bg-card': '#FFFFFF',
  '--bg-highlight': '#faf7f2',
  '--bg-dark': '#1c1c1f',
  '--text-primary': '#151517',
  '--text-muted': '#6B6560',
  '--text-light': '#FFFFFF',
  '--accent': '#d6c4a8',
  '--accent-light': '#e4d6c4',
  '--accent-hover': '#c4b092',
  '--border': '#e4e4e6',
  '--border-strong': '#e4d6c4',
  /* Legacy aliases used across existing step components */
  '--fc-background': '#FAFAF8',
  '--fc-foreground': '#151517',
  '--fc-accent': '#d6c4a8',
  '--fc-accent-light': '#e4d6c4',
  '--fc-border': '#e4e4e6',
  '--fc-muted': '#6B6560',
  '--fc-card': '#FFFFFF',
  '--fc-highlight': '#faf7f2',
} as const

export function floorCustomizerInlineTheme(): CSSProperties {
  return FLOOR_CUSTOMIZER_CSS_VARS as unknown as CSSProperties
}
