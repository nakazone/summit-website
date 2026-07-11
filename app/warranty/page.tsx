import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { WarrantyContent } from '@/components/warranty/WarrantyContent'
import { warrantySeo } from '@/data/warrantyPage'

export const metadata: Metadata = generateSEOMetadata({
  title: warrantySeo.title,
  description: warrantySeo.description,
  keywords: warrantySeo.keywords,
  canonical: '/warranty',
})

export default function WarrantyPage() {
  return (
    <div className="bg-white">
      <WarrantyContent />
    </div>
  )
}
