import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { HiArrowLeft, HiClock, HiCurrencyEuro, HiCheck, HiX } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  fetchPermitTypeBySlug,
  fetchPermitTypeSlugs,
  type PermitType,
} from '@/lib/queries'

interface PermitTypePageProps {
  params: Promise<{ type: string }>
}

export async function generateStaticParams() {
  try {
    const slugs = await fetchPermitTypeSlugs()
    return slugs.map(({ slug }) => ({ type: slug }))
  } catch (error) {
    console.error('Failed to fetch permit type slugs:', error)
    return []
  }
}

export async function generateMetadata({ params }: PermitTypePageProps): Promise<Metadata> {
  const { type } = await params
  const permitType = await fetchPermitTypeBySlug(type)

  if (!permitType) {
    return { title: 'Vergunning niet gevonden' }
  }

  const title = permitType.seoTitle || `${permitType.title} vergunning | ${site.name}`
  const description = permitType.seoDescription || permitType.shortDescription

  return {
    title,
    description,
    alternates: {
      canonical: urls.vergunning(type),
    },
    openGraph: {
      title,
      description,
      url: urls.vergunning(type),
      siteName: site.name,
      locale: 'nl_NL',
      type: 'website',
      images: permitType.heroImage
        ? [{ url: permitType.heroImage.url, alt: permitType.heroImage.alt || permitType.title }]
        : defaultOgImage,
    },
  }
}

function PermitTypeJsonLd({ permitType }: { permitType: PermitType }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `${permitType.title} vergunning aanvragen`,
    description: permitType.introduction,
    step: permitType.processSteps?.map((step) => ({
      '@type': 'HowToStep',
      name: step.title,
      text: step.description,
      position: step.step,
    })),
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
      <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mb-3 mt-6 font-heading text-xl font-semibold text-foreground">{children}</h3>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mb-4 ml-6 list-disc space-y-2 text-foreground-secondary">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2 text-foreground-secondary">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }: { value?: { href: string }; children?: React.ReactNode }) => (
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

export default async function PermitTypePage({ params }: PermitTypePageProps) {
  const { type } = await params
  const permitType = await fetchPermitTypeBySlug(type)

  if (!permitType) {
    notFound()
  }

  return (
    <>
      <PermitTypeJsonLd permitType={permitType} />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <Link
              href="/vergunning"
              className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
            >
              <HiArrowLeft className="h-4 w-4" />
              Alle vergunningen
            </Link>

            {permitType.category && (
              <div className="mb-4">
                <span className="rounded bg-accent-blue/10 px-3 py-1 text-sm font-medium text-accent-blue">
                  {permitType.category.title}
                </span>
              </div>
            )}

            <h1 className="mb-4 font-heading text-h1 font-bold leading-tight text-foreground">
              {permitType.title} vergunning
            </h1>

            <p className="mb-6 text-lg text-foreground-secondary">{permitType.shortDescription}</p>

            <div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-foreground-secondary">
              {permitType.estimatedDuration && (
                <div className="flex items-center gap-2">
                  <HiClock className="h-4 w-4" />
                  <span>Doorlooptijd: {permitType.estimatedDuration}</span>
                </div>
              )}
              {permitType.estimatedCost && (
                <div className="flex items-center gap-2">
                  <HiCurrencyEuro className="h-4 w-4" />
                  <span>Kosten: {permitType.estimatedCost}</span>
                </div>
              )}
            </div>
          </Container>
        </Section>

        {/* Hero Image */}
        {permitType.heroImage && (
          <Section className="!py-0">
            <Container size="medium">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={permitType.heroImage.url}
                  alt={permitType.heroImage.alt || permitType.title}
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
        {permitType.introduction && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <p className="text-lg leading-relaxed text-foreground-secondary">
                {permitType.introduction}
              </p>
            </Container>
          </Section>
        )}

        {/* Exemptions (When you don't need a permit) */}
        {permitType.exemptions && permitType.exemptions.length > 0 && (
          <Section className="bg-green-50 !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-6 flex items-center gap-3 font-heading text-h2 font-semibold text-foreground">
                <HiCheck className="h-6 w-6 text-green-600" />
                Vergunningvrij
              </h2>
              <p className="mb-6 text-foreground-secondary">
                In de volgende situaties is geen vergunning nodig:
              </p>
              <div className="space-y-4">
                {permitType.exemptions.map((exemption, index) => (
                  <div key={index} className="rounded-lg bg-white p-4 shadow-sm">
                    <h3 className="mb-2 font-semibold text-foreground">{exemption.situation}</h3>
                    {exemption.conditions && (
                      <p className="text-sm text-foreground-secondary">{exemption.conditions}</p>
                    )}
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Requirements (When you need a permit) */}
        {permitType.requirements && permitType.requirements.length > 0 && (
          <Section className="bg-orange-50 !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-6 flex items-center gap-3 font-heading text-h2 font-semibold text-foreground">
                <HiX className="h-6 w-6 text-orange-600" />
                Vergunning nodig
              </h2>
              <p className="mb-6 text-foreground-secondary">
                In de volgende situaties is wél een vergunning nodig:
              </p>
              <div className="space-y-4">
                {permitType.requirements.map((req, index) => (
                  <div key={index} className="rounded-lg bg-white p-4 shadow-sm">
                    <h3 className="mb-2 font-semibold text-foreground">{req.situation}</h3>
                    {req.explanation && (
                      <p className="text-sm text-foreground-secondary">{req.explanation}</p>
                    )}
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Dimensions */}
        {permitType.dimensions && (
          <Section className="!py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-6 font-heading text-h2 font-semibold text-foreground">
                Maatvoering
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {permitType.dimensions.maxHeight && (
                  <div className="rounded-lg bg-accent-light-gray p-4">
                    <p className="text-sm text-foreground-secondary">Max. hoogte</p>
                    <p className="text-xl font-semibold text-foreground">
                      {permitType.dimensions.maxHeight}
                    </p>
                  </div>
                )}
                {permitType.dimensions.maxWidth && (
                  <div className="rounded-lg bg-accent-light-gray p-4">
                    <p className="text-sm text-foreground-secondary">Max. breedte</p>
                    <p className="text-xl font-semibold text-foreground">
                      {permitType.dimensions.maxWidth}
                    </p>
                  </div>
                )}
                {permitType.dimensions.maxDepth && (
                  <div className="rounded-lg bg-accent-light-gray p-4">
                    <p className="text-sm text-foreground-secondary">Max. diepte</p>
                    <p className="text-xl font-semibold text-foreground">
                      {permitType.dimensions.maxDepth}
                    </p>
                  </div>
                )}
                {permitType.dimensions.maxArea && (
                  <div className="rounded-lg bg-accent-light-gray p-4">
                    <p className="text-sm text-foreground-secondary">Max. oppervlakte</p>
                    <p className="text-xl font-semibold text-foreground">
                      {permitType.dimensions.maxArea}
                    </p>
                  </div>
                )}
              </div>
              {permitType.dimensions.notes && (
                <p className="mt-4 text-sm text-foreground-secondary">
                  {permitType.dimensions.notes}
                </p>
              )}
            </Container>
          </Section>
        )}

        {/* Process Steps */}
        {permitType.processSteps && permitType.processSteps.length > 0 && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Stappenplan
              </h2>
              <div className="space-y-4">
                {permitType.processSteps.map((step) => (
                  <div key={step.step} className="flex gap-4 rounded-lg bg-white p-6 shadow-sm">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-blue text-white">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">{step.title}</h3>
                      {step.description && (
                        <p className="text-sm text-foreground-secondary">{step.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Main Content */}
        {permitType.content && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <article className="prose prose-lg max-w-none">
                <PortableText value={permitType.content} components={portableTextComponents} />
              </article>
            </Container>
          </Section>
        )}

        {/* Related Permit Types */}
        {permitType.relatedPermitTypes && permitType.relatedPermitTypes.length > 0 && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Gerelateerde vergunningen
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {permitType.relatedPermitTypes.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/vergunning/${related.slug}`}
                    className="group rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-2 font-heading text-lg font-semibold text-foreground group-hover:text-accent-blue">
                      {related.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">{related.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* FAQs */}
        {permitType.faqs && permitType.faqs.length > 0 && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                Veelgestelde vragen
              </h2>
              <div className="space-y-6">
                {permitType.faqs.map((faq, index) => (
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
                {t.permit.cta.replace('{type}', permitType.title.toLowerCase())}
              </h2>
              <p className="mb-6 text-foreground-secondary">
                Check direct of u een vergunning nodig heeft voor uw {permitType.title.toLowerCase()}.
              </p>
              <Button href={urls.signup()} variant="primary" size="large">
                {t.common.getStarted}
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}

export const revalidate = 3600
