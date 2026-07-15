import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { fetchPosts, formatDate, type BlogPost } from '@/lib/blog'

export const metadata: Metadata = {
  title: t.blog.title,
  description: t.blog.subtitle,
  alternates: {
    canonical: urls.blog(),
  },
  openGraph: {
    title: `${t.blog.title} | ${site.name}`,
    description: t.blog.subtitle,
    url: urls.blog(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

function BlogJsonLd({ posts }: { posts: BlogPost[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${t.blog.title} | ${site.name}`,
    description: t.blog.subtitle,
    url: urls.blog(),
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    blogPost: posts.slice(0, 10).map((post) => ({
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
      image: post.mainImage?.url,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-background-white transition-shadow hover:shadow-md">
      {post.mainImage && (
        <Link href={`/blog/${post.slug.current}`}>
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={post.mainImage.url}
              alt={post.mainImage.alt || post.title}
              fill
              className="object-cover transition-transform hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
      )}

      <div className="p-6">
        {post.categories?.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <span
                key={category.slug.current}
                className="rounded bg-accent-orange/10 px-2 py-1 text-xs font-medium text-accent-orange"
              >
                {category.title}
              </span>
            ))}
          </div>
        )}

        <h2 className="mb-3 font-heading text-xl">
          <Link
            href={`/blog/${post.slug.current}`}
            className="text-foreground transition-colors hover:text-accent-orange"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mb-4 line-clamp-3 text-sm text-foreground-secondary">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-foreground-secondary">
          <span>{post.author?.name}</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
      </div>
    </article>
  )
}

export default async function BlogPage() {
  let posts: BlogPost[] = []
  let error: string | null = null

  try {
    posts = await fetchPosts()
  } catch (err) {
    console.error('Failed to fetch posts:', err)
    error = 'Er is een fout opgetreden bij het laden van de blog posts.'
  }

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.blog.title, url: urls.blog() }]} />
      <BlogJsonLd posts={posts} />
      <Header />
      <main className="pt-[72px]">
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pt-12 md:!pt-20">
          <Container size="medium">
            <header className="mb-12 text-center">
              <h1 className="sr-only">
                {t.blog.title}
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-foreground-secondary">
                {t.blog.subtitle}
              </p>
            </header>

            {error && (
              <div className="py-20 text-center">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            {!error && posts.length > 0 && (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            )}

            {!error && posts.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-foreground-secondary">
                  Nog geen blogposts beschikbaar.
                </p>
              </div>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
