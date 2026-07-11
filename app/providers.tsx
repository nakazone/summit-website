'use client'

import { SessionProvider } from 'next-auth/react'
import { AttributionCapture } from '@/components/analytics/AttributionCapture'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AttributionCapture />
      {children}
    </SessionProvider>
  )
}
