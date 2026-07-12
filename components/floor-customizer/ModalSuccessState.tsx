'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

type Props = {
  firstName: string
  email: string
  summaryLine: string
  onClose: () => void
}

export function ModalSuccessState({ firstName, email, summaryLine, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-8 text-center sm:px-8 sm:py-10"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d6c4a8] text-white">
        <Check className="h-8 w-8" strokeWidth={2.5} aria-hidden />
      </div>
      <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#151517]">
        Request Received!
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[#6B6560] sm:text-base">
        Thank you, {firstName}. We&apos;ll reach out to <span className="font-semibold text-[#151517]">{email}</span>{' '}
        within 1 business day.
      </p>
      <p className="mt-4 text-sm font-medium text-[#151517]">Your selections have been saved:</p>
      <p className="mt-2 text-sm text-[#6B6560]">{summaryLine}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex w-full items-center justify-center rounded-sm border border-[#151517] bg-white px-7 py-3.5 text-sm font-medium tracking-wide text-[#151517] transition hover:bg-[#faf7f2] sm:w-auto"
        >
          Close
        </button>
        <Link
          href="/portfolio"
          className="inline-flex w-full items-center justify-center rounded-sm bg-[#151517] px-7 py-3.5 text-sm font-medium tracking-wide text-white no-underline transition hover:bg-[#141416] sm:w-auto"
        >
          See Our Portfolio →
        </Link>
      </div>
    </motion.div>
  )
}
