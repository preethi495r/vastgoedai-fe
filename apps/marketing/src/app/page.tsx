import { Metadata } from 'next'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { faqData } from '@/data/faq'
import { Header, Footer } from '@/components/layout'
import { VideoBubble } from '@/components/common/VideoBubble'
import {
  HeroSection,
  DataSourcesSection,
  AudienceTabsSection,
  LogoCarousel,
  BenefitsSection,
  TestimonialsSection,
  FAQSection,
  CTASection,
} from '@/components/sections'

// SEO Metadata
export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: t.home.hero.subtitle,
  alternates: {
    canonical: urls.home(),
  },
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: t.home.hero.subtitle,
    url: urls.home(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

// JSON-LD Structured Data
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.tagline,
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      {/* Add padding for fixed header */}
      <main className="pt-[72px]">
        <HeroSection />
        <DataSourcesSection />
        <AudienceTabsSection />
        <LogoCarousel />
        <BenefitsSection />
        {/* TODO: re-enable once we have real customer testimonials */}
        {/* <TestimonialsSection /> */}
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
      <VideoBubble />
    </>
  )
}
