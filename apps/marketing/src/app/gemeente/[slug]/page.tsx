import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { HiArrowLeft, HiLocationMarker, HiUsers, HiExternalLink } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  fetchMunicipalityBySlug,
  fetchMunicipalitySlugs,
  type Municipality,
} from '@/lib/queries'

interface MunicipalityPageProps {
  params: Promise<{ slug: string }>
}

/**
 * Generate static paths for all municipalities
 */
export async function generateStaticParams() {
  try {
    const slugs = await fetchMunicipalitySlugs()
    return slugs.map(({ slug }) => ({ slug }))
  } catch (error) {
    console.error('Failed to fetch municipality slugs:', error)
    return []
  }
}

/**
 * Generate metadata for each municipality
 */
export async function generateMetadata({ params }: MunicipalityPageProps): Promise<Metadata> {
  const { slug } = await params
  const municipality = await fetchMunicipalityBySlug(slug)

  if (!municipality) {
    return {
      title: 'Gemeente niet gevonden',
    }
  }

  const title = municipality.seoTitle || `Bouwvergunning ${municipality.name} | ${site.name}`
  const description = municipality.seoDescription || municipality.introduction

  return {
    title,
    description,
    keywords: municipality.seoKeywords,
    alternates: {
      canonical: urls.gemeente(slug),
    },
    openGraph: {
      title,
      description,
      url: urls.gemeente(slug),
      siteName: site.name,
      locale: 'nl_NL',
      type: 'website',
      images: municipality.heroImage
        ? [
            {
              url: municipality.heroImage.url,
              alt: municipality.heroImage.alt || municipality.name,
            },
          ]
        : defaultOgImage,
    },
  }
}

function MunicipalityJsonLd({ municipality }: { municipality: Municipality }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Bouwvergunning ${municipality.name}`,
    description: municipality.introduction,
    url: urls.gemeente(municipality.slug),
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    mainEntity: {
      '@type': 'Place',
      name: municipality.name,
      address: {
        '@type': 'PostalAddress',
        addressLocality: municipality.name,
        addressRegion: municipality.province?.name,
        addressCountry: 'NL',
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

const portableTextComponents = {
  block: {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mb-3 mt-6 font-heading text-xl font-semibold text-foreground">
        {children}
      </h3>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mb-4 ml-6 list-disc space-y-2 text-foreground-secondary">
        {children}
      </ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2 text-foreground-secondary">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({
      value,
      children,
    }: {
      value?: { href: string }
      children?: React.ReactNode
    }) => (
      <a
        href={value?.href}
        className="text-accent-blue underline hover:no-underline"
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
  },
}

export default async function MunicipalityPage({ params }: MunicipalityPageProps) {
  const { slug } = await params
  const municipality = await fetchMunicipalityBySlug(slug)

  if (!municipality) {
    notFound()
  }

  return (
    <>
      <MunicipalityJsonLd municipality={municipality} />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            {municipality.province && (
              <Link
                href={`/kosten-vooronderzoek-bestemmingsplan/${municipality.province.slug}`}
                className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
              >
                <HiArrowLeft className="h-4 w-4" />
                {t.municipality.backToProvince.replace('{province}', municipality.province.name)}
              </Link>
            )}

            {/* Title */}
            <h1 className="mb-4 font-heading text-h1 font-bold leading-tight text-foreground">
              {municipality.heroTitle || `Bouwvergunning ${municipality.name}`}
            </h1>

            {municipality.heroSubtitle && (
              <p className="mb-6 text-lg text-foreground-secondary">
                {municipality.heroSubtitle}
              </p>
            )}

            {/* Meta info */}
            <div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-foreground-secondary">
              {municipality.province && (
                <div className="flex items-center gap-2">
                  <HiLocationMarker className="h-4 w-4" />
                  <span>{municipality.province.name}</span>
                </div>
              )}
              {municipality.population && (
                <div className="flex items-center gap-2">
                  <HiUsers className="h-4 w-4" />
                  <span>{municipality.population.toLocaleString('nl-NL')} inwoners</span>
                </div>
              )}
              {municipality.municipalityWebsite && (
                <a
                  href={municipality.municipalityWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-accent-blue"
                >
                  <HiExternalLink className="h-4 w-4" />
                  <span>Gemeente website</span>
                </a>
              )}
            </div>
          </Container>
        </Section>

        {/* Hero Image */}
        {municipality.heroImage && (
          <Section className="!py-0">
            <Container size="medium">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={municipality.heroImage.url}
                  alt={municipality.heroImage.alt || municipality.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            </Container>
          </Section>
        )}

        {/* Introduction */}
        <Section className="!py-8 md:!py-12">
          <Container size="small">
            <p className="text-lg leading-relaxed text-foreground-secondary">
              {municipality.introduction}
            </p>
          </Container>
        </Section>

        {/* Highlights */}
        {municipality.highlights && municipality.highlights.length > 0 && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Belangrijke informatie
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {municipality.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-background-white p-6 shadow-sm"
                  >
                    <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Main Content */}
        {municipality.content && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <article className="prose prose-lg max-w-none">
                <PortableText value={municipality.content} components={portableTextComponents} />
              </article>
            </Container>
          </Section>
        )}

        {/* Popular Permit Types */}
        {municipality.popularPermitTypes && municipality.popularPermitTypes.length > 0 && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Populaire vergunningen in {municipality.name}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {municipality.popularPermitTypes.map((permitType) => (
                  <Link
                    key={permitType.slug}
                    href={`/vergunning/${permitType.slug}`}
                    className="group rounded-lg bg-background-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-2 font-heading text-lg font-semibold text-foreground group-hover:text-accent-blue">
                      {permitType.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">
                      {permitType.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* FAQs */}
        {municipality.faqs && municipality.faqs.length > 0 && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Veelgestelde vragen over {municipality.name}
              </h2>
              <div className="space-y-6">
                {municipality.faqs.map((faq, index) => (
                  <div key={index} className="border-b border-border pb-6">
                    <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                      {faq.question}
                    </h3>
                    <div className="text-foreground-secondary">
                      <PortableText value={faq.answer} components={portableTextComponents} />
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* CTA Section */}
        <Section className="bg-accent-light-gray !py-12 md:!py-16">
          <Container size="small">
            <div className="text-center">
              <h2 className="mb-4 font-heading text-h3 font-semibold text-foreground">
                {t.municipality.cta.replace('{name}', municipality.name)}
              </h2>
              <p className="mb-6 text-foreground-secondary">
                Ontdek direct wat er mogelijk is op uw adres in {municipality.name}.
              </p>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button href={urls.signup()} variant="primary" size="large">
                  {t.common.getStarted}
                </Button>
                {municipality.permitPortalUrl && (
                  <Button
                    href={municipality.permitPortalUrl}
                    variant="outline"
                    size="large"
                    className="gap-2"
                  >
                    <HiExternalLink className="h-4 w-4" />
                    Omgevingsloket
                  </Button>
                )}
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}

export const revalidate = 3600 // ISR: revalidate every hour
