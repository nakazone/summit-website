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
        className="cta-button-secondary cta-button-sm flex-1 active:scale-[0.98]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden />
        Call {SITE_PHONE_DISPLAY}
      </a>
      <Link
        href="/free-estimate"
        className="cta-button cta-button-sm flex-1 text-center active:scale-[0.98]"
      >
        Free estimate
      </Link>
    </div>
  )
}
