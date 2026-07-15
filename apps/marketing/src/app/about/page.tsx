import { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  AboutHeroSection,
  FoundersSection,
  OriginTimelineSection,
  MilestonesSection,
  MissionSection,
} from '@/components/sections'

export const metadata: Metadata = {
  title: t.about.title,
  description: t.about.description,
  alternates: {
    canonical: urls.about(),
  },
  openGraph: {
    title: `${t.about.title} | ${site.name}`,
    description: t.about.description,
    url: urls.about(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: `${t.about.title} | ${site.name}`,
  url: urls.about(),
  mainEntity: {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    description: site.tagline,
    foundingDate: '2025',
    founders: [
      { '@type': 'Person', name: 'Michel', jobTitle: 'CEO' },
      { '@type': 'Person', name: 'Sreeram', jobTitle: 'CTO' },
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Netherlands',
    },
  },
}

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.about.title, url: urls.about() }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Header />
      <main className="pt-[72px]">
        <AboutHeroSection />
        <FoundersSection />
        <OriginTimelineSection />
        <MilestonesSection />
        <MissionSection />
      </main>
      <Footer />
    </>
  )
}
