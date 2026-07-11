'use client'

import Link from 'next/link'
import { Phone } from 'lucide-react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

/**
 * Dual CTA for paid mobile traffic: call (highest intent) + estimate form.
 * Safe-area padding for notched devices.
 */
export function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex gap-2 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
      role="navigation"
      aria-label="Quick actions"
    >
      <a
        href={SITE_PHONE_TEL}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-3 text-sm font-bold text-text-dark shadow-md active:scale-[0.98] transition-transform"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden />
        Call {SITE_PHONE_DISPLAY}
      </a>
      <Link
        href="/free-estimate"
        className="flex flex-1 items-center justify-center rounded-lg bg-primary px-3 py-3 text-sm font-bold text-white text-center shadow-md active:scale-[0.98] transition-transform"
      >
        Free estimate
      </Link>
    </div>
  )
}
