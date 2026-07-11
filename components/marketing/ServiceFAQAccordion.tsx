'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface FaqItem {
  question: string
  answer: string
}

interface ServiceFAQAccordionProps {
  faqs: FaqItem[]
}

export function ServiceFAQAccordion({ faqs }: ServiceFAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        if (!faq.question?.trim()) return null
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`

        return (
          <div
            key={index}
            className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
          >
            <button
              type="button"
              id={`faq-trigger-${index}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setOpenIndex((prev) => (prev === index ? null : index))
              }
            >
              <span className="text-lg font-semibold text-primary">{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              hidden={!isOpen}
              className="border-t border-gray-100 px-5 pb-4 pt-3"
            >
              <p className="leading-relaxed text-gray-600">{faq.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
