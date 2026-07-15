import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { HiArrowLeft, HiLocationMarker } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  fetchProvinceBySlug,
  fetchProvinceSlugs,
  type Province,
} from '@/lib/queries'

interface ProvincePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const slugs = await fetchProvinceSlugs()
    return slugs.map(({ slug }) => ({ slug }))
  } catch (error) {
    console.error('Failed to fetch province slugs:', error)
    return []
  }
}

export async function generateMetadata({ params }: ProvincePageProps): Promise<Metadata> {
  const { slug } = await params
  const province = await fetchProvinceBySlug(slug)

  if (!province) {
    return { title: 'Provincie niet gevonden' }
  }

  const title = province.seoTitle || `Bouwvergunningen in ${province.name} | ${site.name}`
  const description = province.seoDescription || province.description || `Bekijk alle gemeentes in ${province.name} en hun bouwvergunning informatie.`

  return {
    title,
    description,
    alternates: {
      canonical: urls.provincie(slug),
    },
    openGraph: {
      title,
      description,
      url: urls.provincie(slug),
      siteName: site.name,
      locale: 'nl_NL',
      type: 'website',
      images: province.heroImage
        ? [{ url: province.heroImage.url, alt: province.name }]
        : defaultOgImage,
    },
  }
}

function ProvinceJsonLd({ province }: { province: Province }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Bouwvergunningen in ${province.name}`,
    description: province.description,
    url: urls.provincie(province.slug),
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    about: {
      '@type': 'AdministrativeArea',
      name: province.name,
      containedInPlace: {
        '@type': 'Country',
        name: 'Nederland',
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
      <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">{children}</h2>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
    ),
  },
}

export default async function ProvincePage({ params }: ProvincePageProps) {
  const { slug } = await params
  const province = await fetchProvinceBySlug(slug)

  if (!province) {
    notFound()
  }

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: t.provincesListing.title, url: urls.provincie() },
        { name: province.name, url: urls.provincie(slug) },
      ]} />
      <ProvinceJsonLd province={province} />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <Link
              href="/kosten-vooronderzoek-bestemmingsplan"
              className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
            >
              <HiArrowLeft className="h-4 w-4" />
              Alle provincies
            </Link>

            <h1 className="mb-4 font-heading text-h1 font-bold leading-tight text-foreground">
              {t.province.title.replace('{name}', province.name)}
            </h1>

            {province.description && (
              <p className="mb-6 text-lg text-foreground-secondary">{province.description}</p>
            )}

            {province.municipalities && province.municipalities.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                <HiLocationMarker className="h-4 w-4" />
                <span>{province.municipalities.length} gemeentes</span>
              </div>
            )}
          </Container>
        </Section>

        {/* Hero Image */}
        {province.heroImage && (
          <Section className="!py-0">
            <Container size="medium">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={province.heroImage.url}
                  alt={province.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            </Container>
          </Section>
        )}

        {/* Content */}
        {province.content && (
          <Section className="!py-8 md:!py-12">
            <Container size="small">
              <article className="prose prose-lg max-w-none">
                <PortableText value={province.content} components={portableTextComponents} />
              </article>
            </Container>
          </Section>
        )}

        {/* Municipalities Grid */}
        {province.municipalities && province.municipalities.length > 0 && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="large">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                {t.province.municipalities.replace('{name}', province.name)}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {province.municipalities.map((municipality) => (
                  <Link
                    key={municipality.slug}
                    href={`/gemeente/${municipality.slug}`}
                    className="group rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-1 font-heading text-lg font-semibold text-foreground group-hover:text-accent-blue">
                      {municipality.name}
                    </h3>
                    {municipality.introduction && (
                      <p className="line-clamp-2 text-sm text-foreground-secondary">
                        {municipality.introduction}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* CTA Section */}
        <Section className="!py-12 md:!py-16">
          <Container size="small">
            <div className="text-center">
              <h2 className="mb-4 font-heading text-h3 font-semibold text-foreground">
                Bouwplannen in {province.name}?
              </h2>
              <p className="mb-6 text-foreground-secondary">
                Check direct wat er mogelijk is op uw adres.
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
