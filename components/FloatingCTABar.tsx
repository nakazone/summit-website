'use client'

/**
 * Mobile-only bottom bar: tap-to-call (green) and “Free Quote” opening a modal with HeroLeadForm.
 * Hidden from md breakpoint up (`md:hidden`). Uses z-50 so it sits above page content; modal uses z-[60].
 */
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { HeroLeadForm } from '@/components/HeroLeadForm'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

export function FloatingCTABar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
        role="navigation"
        aria-label="Quick contact"
      >
        <a
          href={SITE_PHONE_TEL}
          className="flex flex-1 items-center justify-center rounded-lg bg-green-600 px-3 py-3 text-sm font-bold text-white shadow-md transition active:scale-[0.98] hover:bg-green-700"
        >
          Call Now
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex flex-1 items-center justify-center rounded-lg bg-primary px-3 py-3 text-sm font-bold text-white shadow-md transition active:scale-[0.98] hover:bg-primary-600"
        >
          Free Quote
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-4 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="floating-cta-modal-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[min(90vh,720px)] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
              <h2 id="floating-cta-modal-title" className="text-lg font-bold text-primary">
                Get a free quote
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 pb-8">
              <p className="mb-4 text-sm text-gray-600">
                We&apos;ll follow up quickly — no obligation.
              </p>
              <HeroLeadForm formId="floating-cta-modal-lead" />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
