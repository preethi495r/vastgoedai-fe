import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { CookieConsentProvider } from '@/contexts/CookieConsentContext'
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider'
import { CookieBanner } from '@/components/common/CookieBanner'
import { site } from '@/lib/site'
import { t } from '@/lib/i18n'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: t.home.hero.subtitle,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <CookieConsentProvider>
          {children}
          <CookieBanner />
          <AnalyticsProvider
            gaId={process.env.NEXT_PUBLIC_GA_ID}
            clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
          />
        </CookieConsentProvider>
      </body>
    </html>
  )
}
