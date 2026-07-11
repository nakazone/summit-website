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
          ['--fc-foreground' as string]: '#1A1A1A',
          ['--fc-accent' as string]: '#8B7355',
          ['--fc-accent-light' as string]: '#C4A882',
          ['--fc-border' as string]: '#E8E4DE',
          ['--fc-muted' as string]: '#6B6560',
          ['--fc-card' as string]: '#FFFFFF',
          ['--fc-highlight' as string]: '#F5F0E8',
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}
