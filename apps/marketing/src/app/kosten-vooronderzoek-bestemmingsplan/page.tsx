import type { Metadata } from 'next'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import ProvincePageClient from './ProvincePageClient'

export const metadata: Metadata = {
  title: 'Kosten Vooronderzoek Bestemmingsplan 2026 — Tarieven per Provincie',
  description: t.provincesListing.metaDescription,
  alternates: {
    canonical: urls.provincie(),
  },
  openGraph: {
    title: `${t.provincesListing.title} | ${site.name}`,
    description: t.provincesListing.metaDescription,
    url: urls.provincie(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

export default function ProvinciePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.provincesListing.title, url: urls.provincie() }]} />
      <ProvincePageClient />
    </>
  )
}
