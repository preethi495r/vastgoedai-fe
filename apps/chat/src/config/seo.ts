/**
 * SEO Configuration
 *
 * Centralized configuration for SEO-related settings.
 * Update these values when rebranding or changing domains.
 */

// Site identity - change these when rebranding
export const SITE_NAME = import.meta.env.VITE_SITE_NAME || 'vastgoedai'
export const SITE_URL = import.meta.env.VITE_SITE_URL || ''

// Default meta content
export const DEFAULT_META = {
  description:
    'AI-gedreven vastgoedanalyse voor Nederland. Krijg direct inzicht in woningwaarde, buurtstatistieken en markttrends.',
  image: '/assets/images/og-image.jpg',
  locale: 'nl_NL',
  type: 'website',
} as const

// Organization info for JSON-LD structured data
export const ORGANIZATION = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/images/logos/vastgoedai-logo.svg`,
  description: 'AI-gedreven vastgoedanalyse voor Nederland',
} as const

// Social media links (add when available)
export const SOCIAL_LINKS: string[] = [
  // 'https://linkedin.com/company/vastgoedai',
  // 'https://twitter.com/vastgoedai',
]
