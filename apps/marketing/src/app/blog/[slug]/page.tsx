import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { HiArrowLeft, HiCalendar, HiUser } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { fetchPostBySlug, fetchPostSlugs, formatDate, type BlogPost } from '@/lib/blog'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

/**
 * Generate static paths for all blog posts
 */
export async function generateStaticParams() {
  try {
    const slugs = await fetchPostSlugs()
    return slugs.map(({ slug }) => ({ slug }))
  } catch (error) {
    console.error('Failed to fetch post slugs:', error)
    return []
  }
}

/**
 * Generate metadata for each blog post
 */
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post niet gevonden',
    }
  }

  const metaTitle = post.seoTitle || post.title
  const metaDescription = post.metaDescription || post.excerpt
  const ogImage = post.ogImageUrl
    ? [{ url: post.ogImageUrl }]
    : post.mainImage
      ? [{ url: post.mainImage.url, alt: post.mainImage.alt || post.title }]
      : defaultOgImage

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: urls.blog(slug),
    },
    openGraph: {
      title: `${metaTitle} | ${site.name}`,
      description: metaDescription,
      url: urls.blog(slug),
      siteName: site.name,
      locale: 'nl_NL',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author.name] : undefined,
      images: ogImage,
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: post.mainImage ? [post.mainImage.url] : undefined,
    },
  }
}

function BlogPostJsonLd({ post }: { post: BlogPost }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: urls.blog(post.slug.current),
    datePublished: post.publishedAt,
    author: post.author
      ? {
          '@type': 'Person',
          name: post.author.name,
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    image: post.mainImage?.url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': urls.blog(post.slug.current),
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

/**
 * Custom components for rendering Portable Text content
 */
const portableTextComponents = {
  block: {
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h1 className="mb-4 mt-8 font-heading text-3xl font-bold text-foreground">
        {children}
      </h1>
    ),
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
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="mb-2 mt-4 font-heading text-lg font-semibold text-foreground">
        {children}
      </h4>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-6 border-l-4 border-accent-orange pl-4 italic text-foreground-secondary">
        {children}
      </blockquote>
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
        className="text-accent-orange underline hover:no-underline"
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
  },
}

/**
 * Custom components for rendering markdown content (imported posts).
 * Shares the same styling as the Portable Text components above.
 */
const markdownComponents = {
  h1: ({ children }: { children?: React.ReactNode }) => (
    <h1 className="mb-4 mt-8 font-heading text-3xl font-bold text-foreground">{children}</h1>
  ),
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">{children}</h2>
  ),
  h3: ({ children }: { children?: React.ReactNode }) => (
    <h3 className="mb-3 mt-6 font-heading text-xl font-semibold text-foreground">{children}</h3>
  ),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="mb-4 leading-relaxed text-foreground-secondary">{children}</p>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="mb-4 ml-6 list-disc space-y-2 text-foreground-secondary">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="mb-4 ml-6 list-decimal space-y-2 text-foreground-secondary">{children}</ol>
  ),
  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote className="my-6 border-l-4 border-accent-orange pl-4 italic text-foreground-secondary">{children}</blockquote>
  ),
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <a
      href={href}
      className="text-accent-orange underline hover:no-underline"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  em: ({ children }: { children?: React.ReactNode }) => (
    <em className="italic">{children}</em>
  ),
}

/**
 * Renders imported post content (flat sections with markdown)
 */
function SectionContent({ post }: { post: BlogPost }) {
  return (
    <>
      {post.intro && (
        <p className="mb-4 leading-relaxed text-foreground-secondary">{post.intro}</p>
      )}
      {post.sections?.map((section, i) => (
        <div key={i}>
          {section.title && (
            <h2 className="mb-4 mt-8 font-heading text-2xl font-semibold text-foreground">
              {section.title}
            </h2>
          )}
          {section.content && (
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {section.content}
            </ReactMarkdown>
          )}
        </div>
      ))}
      {post.conclusion && (
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {post.conclusion}
        </ReactMarkdown>
      )}
    </>
  )
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await fetchPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: t.blog.title, url: urls.blog() },
        { name: post.title, url: urls.blog(post.slug.current) },
      ]} />
      <BlogPostJsonLd post={post} />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent-orange"
            >
              <HiArrowLeft className="h-4 w-4" />
              {t.blog.backToBlog}
            </Link>

            {/* Categories */}
            {post.categories?.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {post.categories.map((category) => (
                  <span
                    key={category.slug.current}
                    className="rounded bg-accent-orange/10 px-3 py-1 text-sm font-medium text-accent-orange"
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="mb-6 font-heading text-h1 font-bold leading-tight text-foreground">
              {post.title}
            </h1>

            {/* Meta info */}
            <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-foreground-secondary">
              {post.author && (
                <div className="flex items-center gap-2">
                  <HiUser className="h-4 w-4" />
                  <span>{post.author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <HiCalendar className="h-4 w-4" />
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </div>
            </div>
          </Container>
        </Section>

        {/* Featured Image */}
        {post.mainImage && (
          <Section className="!py-0">
            <Container size="medium">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={post.mainImage.url}
                  alt={post.mainImage.alt || post.title}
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
        <Section className="!py-8 md:!py-12">
          <Container size="small">
            <article className="prose prose-lg max-w-none">
              {post.body ? (
                <PortableText value={post.body} components={portableTextComponents} />
              ) : (
                <SectionContent post={post} />
              )}
            </article>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className="bg-accent-light-gray !py-12 md:!py-16">
          <Container size="small">
            <div className="text-center">
              <h2 className="mb-4 font-heading text-h3 font-semibold text-foreground">
                Klaar om te beginnen?
              </h2>
              <p className="mb-6 text-foreground-secondary">
                Probeer onze AI-gestuurde vergunningscheck en krijg direct inzicht in de
                mogelijkheden voor uw project.
              </p>
              <Button
                href={urls.signup()}
                variant="primary"
                size="large"
              >
                {post.ctaText || t.common.getStarted}
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
