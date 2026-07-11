'use client'

import Script from 'next/script'

/**
 * Loads gtag once and configures GA4 and/or Google Ads (AW-) if env vars are set.
 * Set NEXT_PUBLIC_GADS_CONVERSION_SEND_TO on the lead form for offline conversion import / Ads tracking.
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const adsId = process.env.NEXT_PUBLIC_GADS_AW_ID
  const scriptId = gaId || adsId

  if (!scriptId) {
    return null
  }

  const configLines = [
    gaId ? `gtag('config', '${gaId}', { send_page_view: true });` : '',
    adsId && adsId !== gaId ? `gtag('config', '${adsId}');` : '',
  ]
    .filter(Boolean)
    .join('\n          ')

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${scriptId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${configLines}
        `}
      </Script>
    </>
  )
}
