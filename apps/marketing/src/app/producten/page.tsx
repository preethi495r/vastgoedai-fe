import { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  ProductHeroSection,
  ProductOfferingSection,
  PipelineSection,
  ProductSourcesSection,
  RapportShowcaseSection,
  ChatShowcaseSection,
  RenovationTypesSection,
  ComparisonSection,
  CoverageSection,
  AudienceShowcaseSection,
  ProductCTASection,
} from '@/components/sections'

export const metadata: Metadata = {
  title: t.products.title,
  description: t.products.description,
  alternates: {
    canonical: urls.producten(),
  },
  openGraph: {
    title: `${t.products.title} | ${site.name}`,
    description: t.products.description,
    url: urls.producten(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: site.name,
  description: t.products.description,
  url: urls.producten(),
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    category: 'Zoning plan analysis',
  },
  publisher: {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Netherlands',
  },
}

export default function ProductenPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: t.products.title, url: urls.producten() }]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Header />
      <main className="pt-[72px]">
        <ProductHeroSection />
        <ProductOfferingSection />
        <PipelineSection />
        <ProductSourcesSection />
        <RapportShowcaseSection />
        <ChatShowcaseSection />
        <RenovationTypesSection />
        <ComparisonSection />
        <CoverageSection />
        <AudienceShowcaseSection />
        <ProductCTASection />
      </main>
      <Footer />
    </>
  )
}
