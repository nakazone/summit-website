export type FaqSchemaItem = {
  question: string
  answer: string
}

/**
 * Builds a FAQPage JSON-LD object for Google rich results.
 *
 * @param items - Question/answer pairs; empty questions should be filtered by callers.
 */
export function buildFaqPageSchema(items: FaqSchemaItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items
      .filter((f) => f.question?.trim() && f.answer?.trim())
      .map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
  }
}
