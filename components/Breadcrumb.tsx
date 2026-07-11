import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { JsonLd } from '@/components/JsonLd'
import { buildBreadcrumbListSchema, type BreadcrumbSchemaItem } from '@/lib/schemas/breadcrumbSchema'
import { cn } from '@/lib/utils'

export type BreadcrumbProps = {
  items: BreadcrumbSchemaItem[]
  className?: string
}

/**
 * Visible trail + BreadcrumbList JSON-LD. Last item is the current page (linked for schema; can be styled as current).
 */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === 0) return null

  const schema = buildBreadcrumbListSchema(items)
  const lastIndex = items.length - 1

  return (
    <>
      <JsonLd schema={schema} />
      <nav aria-label="Breadcrumb" className={cn('text-sm text-text-light', className)}>
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, i) => {
            const isLast = i === lastIndex
            return (
              <li key={`${item.path}-${i}`} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden />}
                {isLast ? (
                  <span className="font-medium text-primary" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="text-primary hover:underline">
                    {item.name}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
