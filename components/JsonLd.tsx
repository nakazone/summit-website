/**
 * Server component that injects a single JSON-LD (Schema.org) graph node.
 *
 * @param schema - Complete JSON-LD object; must include @context and @type as needed.
 */
export function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
