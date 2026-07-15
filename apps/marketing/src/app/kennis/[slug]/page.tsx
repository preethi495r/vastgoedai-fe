import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { HiArrowLeft, HiCalendar, HiUser, HiRefresh } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import {
  fetchKnowledgeArticleBySlug,
  fetchKnowledgeArticleSlugs,
  type KnowledgeArticle,
} from '@/lib/queries'

interface KnowledgeArticlePageProps {
  params: Promise<{ slug: string }>
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export async function generateStaticParams() {
  try {
    const slugs = await fetchKnowledgeArticleSlugs()
    return slugs.map(({ slug }) => ({ slug }))
  } catch (error) {
    console.error('Failed to fetch knowledge article slugs:', error)
    return []
  }
}

export async function generateMetadata({ params }: KnowledgeArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await fetchKnowledgeArticleBySlug(slug)

  if (!article) {
    return { title: 'Artikel niet gevonden' }
  }

  const title = article.seoTitle || `${article.title} | ${site.name}`
  const description = article.seoDescription || article.excerpt

  return {
    title,
    description,
    alternates: {
      canonical: urls.kennis(slug),
    },
    openGraph: {
      title,
      description,
      url: urls.kennis(slug),
      siteName: site.name,
      locale: 'nl_NL',
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: article.author ? [article.author.name] : undefined,
      images: article.heroImage
        ? [{ url: article.heroImage.url, alt: article.title }]
        : defaultOgImage,
    },
  }
}

function KnowledgeArticleJsonLd({ article }: { article: KnowledgeArticle }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    url: urls.kennis(article.slug),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: article.author
      ? {
          '@type': 'Person',
          name: article.author.name,
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    image: article.heroImage?.url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': urls.kennis(article.slug),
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
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h1 className="mb-4 mt-8 font-heading text-3xl font-bold text-foreground">{children}</h1>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mb-3 mt-6 font-heading text-xl font-semibold text-foreground">{children}</h3>
    ),
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="mb-2 mt-4 font-heading text-lg font-semibold text-foreground">{children}</h4>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-6 border-l-4 border-accent-blue pl-4 italic text-foreground-secondary">
        {children}
      </blockquote>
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
    em: ({ children }: { children?: React.ReactNode }) => <em className="italic">{children}</em>,
  },
}

export default async function KnowledgeArticlePage({ params }: KnowledgeArticlePageProps) {
  const { slug } = await params
  const article = await fetchKnowledgeArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  return (
    <>
      <KnowledgeArticleJsonLd article={article} />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <Link
              href="/kennis"
              className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
            >
              <HiArrowLeft className="h-4 w-4" />
              {t.knowledge.title}
            </Link>

            {article.category && (
              <div className="mb-4">
                <span className="rounded bg-accent-blue/10 px-3 py-1 text-sm font-medium text-accent-blue">
                  {article.category.title}
                </span>
              </div>
            )}

            <h1 className="mb-6 font-heading text-h1 font-bold leading-tight text-foreground">
              {article.title}
            </h1>

            <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-foreground-secondary">
              {article.author && (
                <div className="flex items-center gap-2">
                  <HiUser className="h-4 w-4" />
                  <span>{article.author.name}</span>
                </div>
              )}
              {article.publishedAt && (
                <div className="flex items-center gap-2">
                  <HiCalendar className="h-4 w-4" />
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
              )}
              {article.updatedAt && (
                <div className="flex items-center gap-2">
                  <HiRefresh className="h-4 w-4" />
                  <span>Bijgewerkt: {formatDate(article.updatedAt)}</span>
                </div>
              )}
            </div>
          </Container>
        </Section>

        {/* Hero Image */}
        {article.heroImage && (
          <Section className="!py-0">
            <Container size="medium">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={article.heroImage.url}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            </Container>
          </Section>
        )}

        {/* Excerpt */}
        <Section className="!py-8 md:!py-12">
          <Container size="small">
            <p className="text-lg font-medium leading-relaxed text-foreground">
              {article.excerpt}
            </p>
          </Container>
        </Section>

        {/* Content */}
        {article.content && (
          <Section className="!py-0 md:!py-0">
            <Container size="small">
              <article className="prose prose-lg max-w-none">
                <PortableText value={article.content} components={portableTextComponents} />
              </article>
            </Container>
          </Section>
        )}

        {/* Related Content */}
        {((article.relatedMunicipalities && article.relatedMunicipalities.length > 0) ||
          (article.relatedPermitTypes && article.relatedPermitTypes.length > 0)) && (
          <Section className="bg-accent-light-gray !py-8 md:!py-12">
            <Container size="medium">
              {article.relatedMunicipalities && article.relatedMunicipalities.length > 0 && (
                <div className="mb-8">
                  <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                    Gerelateerde gemeentes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {article.relatedMunicipalities.map((municipality) => (
                      <Link
                        key={municipality.slug}
                        href={`/gemeente/${municipality.slug}`}
                        className="rounded bg-white px-3 py-1 text-sm text-foreground-secondary transition-colors hover:bg-accent-blue hover:text-white"
                      >
                        {municipality.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {article.relatedPermitTypes && article.relatedPermitTypes.length > 0 && (
                <div>
                  <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                    Gerelateerde vergunningen
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {article.relatedPermitTypes.map((permitType) => (
                      <Link
                        key={permitType.slug}
                        href={`/vergunning/${permitType.slug}`}
                        className="rounded bg-white px-3 py-1 text-sm text-foreground-secondary transition-colors hover:bg-accent-blue hover:text-white"
                      >
                        {permitType.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </Container>
          </Section>
        )}

        {/* Related Articles */}
        {article.relatedArticles && article.relatedArticles.length > 0 && (
          <Section className="!py-8 md:!py-12">
            <Container size="medium">
              <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
                {t.knowledge.relatedArticles}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {article.relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/kennis/${related.slug}`}
                    className="group rounded-lg bg-accent-light-gray p-6 transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-2 font-heading text-lg font-semibold text-foreground group-hover:text-accent-blue">
                      {related.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-foreground-secondary">
                      {related.excerpt}
                    </p>
                  </Link>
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
                Klaar om te beginnen?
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
