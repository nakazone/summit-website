import type { FaqSchemaItem } from '@/lib/schemas/faqSchema'

/**
 * Generic FAQ content for service pages that have no CMS FAQs yet (keeps FAQPage schema valid).
 */
export function getDefaultServicePageFaqs(serviceName: string): FaqSchemaItem[] {
  return [
    {
      question: `Does Summit Flooring offer ${serviceName} in the Denver metro area?`,
      answer: `Yes. Summit Flooring provides professional ${serviceName.toLowerCase()} for homeowners and investors across Denver, Aurora, Lakewood, and surrounding Front Range communities. Request a free estimate to confirm timeline and scope for your project.`,
    },
    {
      question: 'How do I get a quote?',
      answer:
        'Call us or submit the estimate form on our website. We typically respond within one business day and can schedule an on-site visit to measure, assess subfloor conditions, and deliver a written quote.',
    },
    {
      question: 'Are you licensed and insured?',
      answer:
        'Summit Flooring is a licensed and insured flooring contractor. We carry liability coverage and stand behind our workmanship with a written warranty on qualifying projects.',
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Timeline depends on square footage, material choice, and drying or cure times for finishes. Smaller rooms may take a few days; whole-home work can run longer. We give you a clear schedule before work begins.',
    },
  ]
}
