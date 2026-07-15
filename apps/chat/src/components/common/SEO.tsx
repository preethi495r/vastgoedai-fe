/**
 * SEO Component
 *
 * Renders meta tags for SEO and social sharing using React 19's native
 * document metadata support. Tags are automatically hoisted to <head>.
 *
 * @example
 * <SEO
 *   title="Over ons"
 *   description="Leer meer over vastgoedai..."
 *   url="/about"
 * />
 */

import { SITE_NAME, SITE_URL, DEFAULT_META } from '@/config/seo'

export interface SEOProps {
  /** Page title - will be appended with site name (e.g., "About | vastgoedai") */
  title?: string
  /** Meta description for search engines */
  description?: string
  /** OG image URL (absolute or relative to SITE_URL) */
  image?: string
  /** Page path (e.g., "/about") - used for canonical URL */
  url?: string
  /** Content type - 'website' for pages, 'article' for blog posts */
  type?: 'website' | 'article'
  /** ISO date string for article publication date */
  publishedAt?: string
  /** Author name for articles */
  author?: string
  /** Set to true to prevent search engine indexing */
  noIndex?: boolean
}

export function SEO({
  title,
  description = DEFAULT_META.description,
  image = DEFAULT_META.image,
  url = '',
  type = DEFAULT_META.type,
  publishedAt,
  author,
  noIndex = false,
}: SEOProps) {
  // Build full title with site name
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME

  // Build absolute URLs
  const canonicalUrl = `${SITE_URL}${url}`
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={DEFAULT_META.locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Article-specific meta tags */}
      {type === 'article' && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
    </>
  )
}
