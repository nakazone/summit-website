import type { CSSProperties, ReactNode } from 'react'
import { Playfair_Display } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export default function FloorCustomizerLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${playfair.variable} min-h-screen`}
      style={
        {
          ['--fc-background' as string]: '#FAFAF8',
          ['--fc-foreground' as string]: '#151517',
          ['--fc-accent' as string]: '#d6c4a8',
          ['--fc-accent-light' as string]: '#e4d6c4',
          ['--fc-border' as string]: '#e4e4e6',
          ['--fc-muted' as string]: '#6B6560',
          ['--fc-card' as string]: '#FFFFFF',
          ['--fc-highlight' as string]: '#faf7f2',
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}
