import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { AboutUs } from '@/components/marketing/AboutUs'

export const metadata: Metadata = generateSEOMetadata({
  title: 'About Us',
  description:
    'Since 2018, Summit Flooring has been transforming homes with craftsmanship and integrity. Denver\'s trusted hardwood flooring experts from NJ, NY, PA, and CO.',
  keywords: ['about Summit Flooring', 'flooring company Denver', 'hardwood flooring experts', 'family-owned flooring'],
  canonical: '/about',
})

export default function AboutPage() {
  return (
    <div className="bg-white">
      <AboutUs asPage />
    </div>
  )
}
