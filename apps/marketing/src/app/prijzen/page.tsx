import { Metadata } from 'next'
import Link from 'next/link'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { PricingAccordion } from './PricingAccordion'
import { PricingCard } from './PricingCard'
import { PricingComparisonTable } from './PricingComparisonTable'
import type { PricingPlan } from './types'

export const metadata: Metadata = {
  title: t.pricing.title,
  description: t.pricing.description,
  alternates: {
    canonical: urls.pricing(),
  },
  openGraph: {
    title: `${t.pricing.title} | ${site.name}`,
    description: t.pricing.description,
    url: urls.pricing(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const pricingPlans: PricingPlan[] = [
  {
    name: t.pricing.plans.payAsYouGo.name,
    description: t.pricing.plans.payAsYouGo.description,
    price: t.pricing.plans.payAsYouGo.price,
    period: t.pricing.plans.payAsYouGo.period,
    features: t.pricing.plans.payAsYouGo.features,
    href: urls.dashboard(),
    ctaLabel: t.pricing.getFree,
  },
  {
    name: t.pricing.plans.starter.name,
    description: t.pricing.plans.starter.description,
    price: t.pricing.plans.starter.price,
    period: t.pricing.plans.starter.period,
    vatNote: t.pricing.plans.starter.vatNote,
    credits: t.pricing.plans.starter.credits,
    features: t.pricing.plans.starter.features,
    href: urls.dashboard(),
    ctaLabel: t.pricing.startNow,
  },
  {
    name: t.pricing.plans.professional.name,
    description: t.pricing.plans.professional.description,
    price: t.pricing.plans.professional.price,
    period: t.pricing.plans.professional.period,
    vatNote: t.pricing.plans.professional.vatNote,
    highlight: t.pricing.plans.professional.highlight,
    credits: t.pricing.plans.professional.credits,
    features: t.pricing.plans.professional.features,
    popular: true,
    href: urls.dashboard(),
    ctaLabel: t.pricing.startNow,
  },
  {
    name: t.pricing.plans.business.name,
    description: t.pricing.plans.business.description,
    price: t.pricing.plans.business.price,
    period: t.pricing.plans.business.period,
    vatNote: t.pricing.plans.business.vatNote,
    highlight: t.pricing.plans.business.highlight,
    credits: t.pricing.plans.business.credits,
    features: t.pricing.plans.business.features,
    href: urls.dashboard(),
    ctaLabel: t.pricing.startNow,
  },
]

export default function PricingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.pricing.title, url: urls.pricing() }]} />
      <Header />
      <main className="pt-[72px]">
        <Section background="alt">
          <Container>
            <h1 className="sr-only">{t.pricing.title}</h1>

            <div className="mx-auto hidden max-w-6xl gap-8 md:grid md:grid-cols-2 lg:grid-cols-4">
              {pricingPlans.map((plan) => (
                <PricingCard key={plan.name} plan={plan} />
              ))}
            </div>

            <div className="md:hidden">
              <PricingAccordion plans={pricingPlans} />
            </div>
          </Container>
        </Section>

        <Section background="default">
          <Container>
            {/* Market-comparison banner — sits above the feature comparison table */}
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 font-heading text-xl font-medium leading-relaxed text-foreground">
                {t.pricing.marketComparisonBanner.split(t.pricing.marketComparisonBannerEmphasis)[0]}
                <em className="italic font-semibold text-accent-orange">
                  {t.pricing.marketComparisonBannerEmphasis}
                </em>
                {t.pricing.marketComparisonBanner.split(t.pricing.marketComparisonBannerEmphasis)[1]}
              </p>
              <Link
                href={urls.provincie()}
                className="inline-flex items-center gap-1 text-base font-medium text-accent-orange hover:underline"
              >
                {t.pricing.marketComparisonBannerLink}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <PricingComparisonTable />
          </Container>
        </Section>

        <Section background="default">
          <Container size="small">
            <div className="text-center">
              <h2 className="mb-4 font-heading text-h3 font-normal italic text-foreground">
                {t.pricing.contactQuestion}
              </h2>
              <p className="mb-6 text-foreground-secondary">{t.pricing.contactText}</p>
              <Button href={urls.contact()} variant="secondary">
                {t.pricing.contactSales}
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
