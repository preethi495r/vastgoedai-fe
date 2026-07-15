/**
 * Blog Service
 *
 * Fetches blog content from Sanity CMS using GROQ queries.
 * Normalizes both manual posts (Portable Text) and imported posts (flat fields)
 * into a single BlogPost shape for consistent rendering.
 */

import { sanityClient, isSanityConfigured } from './sanity'
import type { PortableTextBlock } from '@portabletext/types'

/**
 * Blog post type matching Sanity schema.
 * Supports both manual (Portable Text) and imported (flat field) posts.
 */
export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  mainImage: {
    url: string
    alt?: string
  } | null
  publishedAt: string
  author: {
    name: string
    image?: { url: string }
  } | null
  categories: Array<{
    title: string
    slug: { current: string }
  }>
  body?: PortableTextBlock[]

  // Flat content sections (from imported posts)
  intro?: string
  sections?: Array<{ title: string; content: string }>
  conclusion?: string

  // SEO fields (from imported posts)
  seoTitle?: string
  metaDescription?: string
  focusKeyword?: string
  ogImageUrl?: string

  // CTA fields (from imported posts)
  ctaText?: string
  ctaUrl?: string

  // Geo targeting (from imported posts)
  municipality?: string
  tags?: string
}

/**
 * Category type
 */
export interface Category {
  title: string
  slug: { current: string }
  description?: string
}

/**
 * GROQ query for fetching all published posts.
 * Fetches both manual and imported fields.
 * Visibility is controlled by Sanity's native publish state (CDN only returns published docs).
 * The custom status field is for internal editorial workflow only.
 */
const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  "mainImage": mainImage{ "url": asset->url, alt },
  publishedAt,
  "authorRef": author->{ name, "image": image{ "url": asset->url } },
  "authorString": select(author._type == "reference" => null, defined(author) => author),
  "categories": categories[]->{ title, "slug": slug },
  intro,
  featuredImageUrl,
  featuredImageAlt,
  category
}`

/**
 * GROQ query for fetching a single post by slug.
 * Includes full content fields for both post types.
 */
const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  body,
  "mainImage": mainImage{ "url": asset->url, alt },
  publishedAt,
  "authorRef": author->{ name, "image": image{ "url": asset->url } },
  "authorString": select(author._type == "reference" => null, defined(author) => author),
  "categories": categories[]->{ title, "slug": slug },
  intro,
  section1Title, section1Content,
  section2Title, section2Content,
  section3Title, section3Content,
  section4Title, section4Content,
  section5Title, section5Content,
  conclusion,
  ctaText,
  ctaUrl,
  seoTitle,
  metaDescription,
  focusKeyword,
  featuredImageUrl,
  featuredImageAlt,
  ogImageUrl,
  category,
  tags,
  municipality
}`

/**
 * GROQ query for fetching all post slugs (for static generation)
 */
const postSlugsQuery = `*[_type == "post"]{ "slug": slug.current }`

/**
 * GROQ query for fetching all categories
 */
const categoriesQuery = `*[_type == "category"] | order(title asc) {
  title,
  "slug": slug,
  description
}`

// ---------------------------------------------------------------------------
// Normalizer — maps both post types into the standard BlogPost shape
// ---------------------------------------------------------------------------

/**
 * Normalize a raw Sanity post into the standard BlogPost shape.
 * Handles both manual posts (Portable Text, references) and
 * imported posts (flat fields, plain strings).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizePost(raw: any): BlogPost {
  // Author: prefer dereferenced author, fall back to string
  let author: BlogPost['author'] = null
  if (raw.authorRef) {
    author = raw.authorRef
  } else if (raw.authorString && typeof raw.authorString === 'string') {
    author = { name: raw.authorString }
  }

  // Image: prefer Sanity asset, fall back to external URL
  let mainImage: BlogPost['mainImage'] = null
  if (raw.mainImage?.url) {
    mainImage = raw.mainImage
  } else if (raw.featuredImageUrl) {
    mainImage = { url: raw.featuredImageUrl, alt: raw.featuredImageAlt || raw.title }
  }

  // Excerpt: prefer excerpt field, fall back to intro
  const excerpt = raw.excerpt || raw.intro || ''

  // Categories: prefer reference array, fall back to string
  let categories: BlogPost['categories'] = []
  if (raw.categories?.length > 0) {
    categories = raw.categories
  } else if (raw.category) {
    categories = [{ title: raw.category, slug: { current: raw.category.toLowerCase().replace(/\s+/g, '-') } }]
  }

  // Body: Portable Text for manual posts, undefined for imported
  const body: PortableTextBlock[] | undefined = raw.body

  // Sections: collect flat section fields into an array for imported posts
  const sections: Array<{ title: string; content: string }> = []
  for (let i = 1; i <= 5; i++) {
    const title = raw[`section${i}Title`] as string | undefined
    const content = raw[`section${i}Content`] as string | undefined
    if (title || content) {
      sections.push({ title: title || '', content: content || '' })
    }
  }

  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    excerpt,
    mainImage,
    publishedAt: raw.publishedAt,
    author,
    categories,
    body,

    // Flat content (imported posts)
    intro: raw.intro,
    sections: sections.length > 0 ? sections : undefined,
    conclusion: raw.conclusion,

    // SEO fields (pass through, used in metadata)
    seoTitle: raw.seoTitle,
    metaDescription: raw.metaDescription,
    focusKeyword: raw.focusKeyword,
    ogImageUrl: raw.ogImageUrl,

    // CTA fields
    ctaText: raw.ctaText,
    ctaUrl: raw.ctaUrl,

    // Geo/tags
    municipality: raw.municipality,
    tags: raw.tags,
  }
}

// ---------------------------------------------------------------------------
// Fetch functions
// ---------------------------------------------------------------------------

/**
 * Fetch all published blog posts
 */
export async function fetchPosts(): Promise<BlogPost[]> {
  if (!isSanityConfigured || !sanityClient) {
    return []
  }
  const raw = await sanityClient.fetch(postsQuery)
  return raw.map(normalizePost)
}

/**
 * Fetch a single blog post by its slug
 */
export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSanityConfigured || !sanityClient) {
    return null
  }
  const raw = await sanityClient.fetch(postBySlugQuery, { slug })
  return raw ? normalizePost(raw) : null
}

/**
 * Fetch all post slugs for static generation
 */
export async function fetchPostSlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured || !sanityClient) {
    return []
  }
  return sanityClient.fetch(postSlugsQuery)
}

/**
 * Fetch all categories
 */
export async function fetchCategories(): Promise<Category[]> {
  if (!isSanityConfigured || !sanityClient) {
    return []
  }
  return sanityClient.fetch(categoriesQuery)
}

/**
 * Format date for display in Dutch locale
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
