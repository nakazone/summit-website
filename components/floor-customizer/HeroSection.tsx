'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const steps = ['Wood species', 'Grade', 'Stain', 'Finish', 'Add-Ons']

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--fc-border)] bg-[var(--fc-highlight)]">
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(135deg, #C4A88222 0%, transparent 50%), url(/assets/project2.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--fc-border)] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fc-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--fc-accent)]" aria-hidden />
            Exclusive Tool
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold tracking-tight text-[var(--fc-foreground)] sm:text-5xl lg:text-6xl">
            Design Your Perfect Floor
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--fc-muted)] sm:text-xl">
            Choose your wood, grade, stain color, and finish — then request your free estimate with everything
            pre-selected.
          </p>
        </motion.div>

        <motion.ol
          className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3 sm:gap-4"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {steps.map((label, i) => (
            <motion.li
              key={label}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
              className="flex items-center gap-2 rounded-full border border-[var(--fc-border)] bg-white/90 px-3 py-1.5 text-xs font-medium text-[var(--fc-foreground)] sm:text-sm"
            >
              <a href={`#fc-step-${i + 1}`} className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--fc-accent)] text-xs font-bold text-white">
                  {i + 1}
                </span>
                {label}
              </a>
            </motion.li>
          ))}
        </motion.ol>

        <motion.a
          href="#fc-configurator"
          className="mt-12 inline-flex items-center justify-center rounded-lg bg-[var(--fc-accent)] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#75624a]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          Start Customizing ↓
        </motion.a>
        <div id="fc-hero-sentinel" className="pointer-events-none absolute bottom-0 left-0 h-1 w-full" aria-hidden />
      </div>
    </section>
  )
}
