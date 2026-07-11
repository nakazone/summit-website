'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { inspirationCombinations } from '@/data/floorCustomizer/inspiration'

type Props = {
  onApply: (combo: (typeof inspirationCombinations)[0]) => void
}

export function InspirationCombinations({ onApply }: Props) {
  return (
    <section className="border-t border-[#E8E4DE] bg-[#F5F0E8] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1A1A1A] sm:text-4xl">
          Popular Combinations
        </h2>
        <p className="mt-2 max-w-2xl text-[#6B6560]">See what our Denver customers love most.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {inspirationCombinations.map((c, i) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex flex-col overflow-hidden rounded-sm border border-[#E8E4DE] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image src={c.image} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw,33vw" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-[#1A1A1A]">{c.title}</h3>
                <p className="mt-2 text-sm text-[#6B6560]">{c.blurb}</p>
                {c.addOnIds?.includes('high-traffic-coat') ? (
                  <p className="mt-2">
                    <span className="inline-block rounded-sm border border-[#C4A882] bg-[#F5F0E8] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#8B7355]">
                      + High Traffic Coat
                    </span>
                  </p>
                ) : null}
                <div className="mt-4 flex flex-col gap-2 sm:mt-auto">
                  <button
                    type="button"
                    onClick={() => onApply(c)}
                    className="inline-flex w-full items-center justify-center rounded-sm bg-[#1A1A1A] py-3 text-sm font-medium tracking-wide text-white transition hover:bg-[#3A3A3A]"
                  >
                    Apply This Look →
                  </button>
                  <Link href="/portfolio" className="text-center text-xs font-medium text-[#8B7355] hover:underline">
                    View portfolio
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
