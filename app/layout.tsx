import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { StickyMobileCTA } from '@/components/ui/StickyMobileCTA'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { Providers } from './providers'
import { generateWebSiteSchema, generateOrganizationSchema } from '@/lib/schema'
import { SITE_NAME } from '@/lib/siteConfig'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

function getMetadataBaseUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw) {
    return new URL('http://localhost:3000')
  }
  const normalized = raw.replace(/\/$/, '')
  try {
    return new URL(normalized)
  } catch {
    // Invalid placeholder (e.g. https://[YOUR_DOMAIN]) — fall back so `next build` still succeeds.
    return new URL('http://localhost:3000')
  }
}

const defaultTitle = 'Summit Flooring — Denver Flooring Experts'
const defaultDescription =
  "Summit Flooring is Denver's trusted hardwood flooring contractor. We offer installation, refinishing, LVP, laminate, and water damage repair across the Denver metro area. Free estimates."

export const metadata: Metadata = {
  metadataBase: getMetadataBaseUrl(),
  title: {
    default: defaultTitle,
    template: '%s | Summit Flooring — Denver Flooring Experts',
  },
  description: defaultDescription,
  keywords: [
    'hardwood flooring Denver',
    'floor refinishing Denver',
    'LVP installation Colorado',
    'laminate flooring Denver',
    'water damage floor repair Denver',
    'flooring contractor Front Range',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/assets/logoSummitFlooring.png',
    apple: '/assets/logoSummitFlooring.png',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Summit Flooring',
    url: '/',
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const webSiteSchema = generateWebSiteSchema()
  const organizationSchema = generateOrganizationSchema()

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="pt-20 md:pt-24 pb-[5.5rem] md:pb-0">
        <GoogleAnalytics />
        <Providers>
          <Header />
          <main id="main-content" className="min-h-screen" role="main">
            {children}
          </main>
          <Footer />
          <StickyMobileCTA />
        </Providers>
      </body>
    </html>
  )
}
