'use client'

import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { useFloorCustomizer } from '@/hooks/useFloorCustomizer'
import { HeroSection } from '@/components/floor-customizer/HeroSection'
import { StickySummaryBar } from '@/components/floor-customizer/StickySummaryBar'
import { LivePreviewPanel } from '@/components/floor-customizer/LivePreviewPanel'
import { Step1Species } from '@/components/floor-customizer/steps/Step1Species'
import { Step2Grade } from '@/components/floor-customizer/steps/Step2Grade'
import { Step3Stain } from '@/components/floor-customizer/steps/Step3Stain'
import { Step4Finish } from '@/components/floor-customizer/steps/Step4Finish'
import { Step5AddOns } from '@/components/floor-customizer/steps/Step5AddOns'
import { InspirationCombinations } from '@/components/floor-customizer/InspirationCombinations'
import { WhatHappensNext } from '@/components/floor-customizer/WhatHappensNext'
import { Disclaimer } from '@/components/floor-customizer/Disclaimer'
import { EstimateModal } from '@/components/floor-customizer/EstimateModal'
import { inspirationCombinations } from '@/data/floorCustomizer/inspiration'
import { speciesById } from '@/data/floorCustomizer/species'
import { gradeByUrlSlug } from '@/data/floorCustomizer/grades'
import { stainById } from '@/data/floorCustomizer/stains'
import { finishBySlug } from '@/data/floorCustomizer/finishes'

export function FloorCustomizerClient() {
  const c = useFloorCustomizer()
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [saveFeedback, setSaveFeedback] = useState<'idle' | 'copied'>('idle')
  const [shakeConfigurator, setShakeConfigurator] = useState(false)

  const toggleHighTraffic = useCallback(() => {
    c.setAddOnIds((prev) =>
      prev.includes('high-traffic-coat') ? prev.filter((x) => x !== 'high-traffic-coat') : [...prev, 'high-traffic-coat'],
    )
  }, [c])

  const onSaveLink = useCallback(async () => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    try {
      await navigator.clipboard.writeText(url)
      setSaveFeedback('copied')
      setTimeout(() => setSaveFeedback('idle'), 2000)
    } catch {
      setSaveFeedback('idle')
    }
  }, [])

  const scrollToFirstMissing = useCallback(() => {
    if (!c.species) document.getElementById('fc-step-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (!c.grade) document.getElementById('fc-step-2')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (!c.stain) document.getElementById('fc-step-3')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (!c.finish) document.getElementById('fc-step-4')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setShakeConfigurator(true)
    setTimeout(() => setShakeConfigurator(false), 600)
  }, [c])

  const onApplyInspiration = useCallback(
    (combo: (typeof inspirationCombinations)[0]) => {
      const s = speciesById(combo.speciesId)
      const g = gradeByUrlSlug(combo.gradeUrlSlug)
      const st = stainById(combo.stainId)
      const f = finishBySlug(combo.finishSlug)
      if (s && g && st && f) {
        c.applyAll(s, g, st, f, combo.addOnIds ?? [])
        document.getElementById('fc-configurator')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [c],
  )

  const openQuote = useCallback(() => setQuoteOpen(true), [])
  const closeQuote = useCallback(() => setQuoteOpen(false), [])

  return (
    <div className="min-h-screen bg-[var(--fc-background)] text-[var(--fc-foreground)]">
      <EstimateModal
        open={quoteOpen}
        onClose={closeQuote}
        species={c.species}
        grade={c.grade}
        stain={c.stain}
        finish={c.finish}
        addOnIds={c.addOnIds}
      />
      <StickySummaryBar
        species={c.species}
        grade={c.grade}
        stain={c.stain}
        finish={c.finish}
        addOnIds={c.addOnIds}
        isComplete={c.isQuoteReady}
        onRequestQuote={openQuote}
        onIncompleteClick={scrollToFirstMissing}
      />
      <HeroSection />
      <motion.div
        id="fc-configurator"
        animate={shakeConfigurator ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        className="scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 space-y-12 lg:order-1 lg:col-span-7">
              <Step1Species selected={c.species} onSelect={c.setSpecies} />
              <Step2Grade selected={c.grade} onSelect={c.setGrade} />
              <Step3Stain selected={c.stain} onSelect={c.setStain} />
              <Step4Finish selected={c.finish} onSelect={c.setFinish} />
              <Step5AddOns highTrafficSelected={c.hasHighTrafficAddOn} onToggleHighTraffic={toggleHighTraffic} />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <LivePreviewPanel
                species={c.species}
                grade={c.grade}
                stain={c.stain}
                finish={c.finish}
                addOnIds={c.addOnIds}
                completeCount={c.coreCompleteCount}
                isComplete={c.isQuoteReady}
                onRequestQuote={openQuote}
                onSaveLink={onSaveLink}
                saveFeedback={saveFeedback}
              />
            </div>
          </div>
        </div>
      </motion.div>
      <InspirationCombinations onApply={onApplyInspiration} />
      <WhatHappensNext onScheduleClick={openQuote} />
      <Disclaimer />
    </div>
  )
}
