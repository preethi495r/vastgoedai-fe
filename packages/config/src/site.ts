// packages/config/src/site.ts

export interface SiteConfig {
  // Brand
  name: string
  tagline: string
  companyName: string

  // URLs
  url: string
  appUrl: string
  apiUrl: string

  // Social
  twitter?: string
  linkedin?: string
}

/**
 * Creates site configuration from environment variables.
 * Works with both Next.js (NEXT_PUBLIC_*) and Vite (VITE_*) env vars.
 *
 * Usage:
 *   // In Next.js
 *   const site = createSiteConfig(process.env)
 *
 *   // In Vite
 *   const site = createSiteConfig(import.meta.env)
 */
export function createSiteConfig(env: Record<string, string | undefined>): SiteConfig {
  return {
    // Brand - defaults can be changed when brand changes
    name: env.NEXT_PUBLIC_SITE_NAME || env.VITE_SITE_NAME || 'vastgoedai',
    tagline: env.NEXT_PUBLIC_SITE_TAGLINE || env.VITE_SITE_TAGLINE || 'AI-gestuurde vergunningscheck',
    companyName: env.NEXT_PUBLIC_COMPANY_NAME || env.VITE_COMPANY_NAME || 'vastgoedai B.V.',

    // URLs - MUST be set via environment variables
    url: env.NEXT_PUBLIC_SITE_URL || env.VITE_SITE_URL || '',
    appUrl: env.NEXT_PUBLIC_APP_URL || env.VITE_APP_URL || '',
    apiUrl: env.NEXT_PUBLIC_API_URL || env.VITE_API_URL || '',

    // Social
    twitter: env.NEXT_PUBLIC_TWITTER || env.VITE_TWITTER,
    linkedin: env.NEXT_PUBLIC_LINKEDIN || env.VITE_LINKEDIN,
  }
}

/**
 * Helper to generate full URLs
 */
export function createUrlHelpers(site: SiteConfig) {
  return {
    // Marketing site URLs
    home: () => site.url,
    pricing: () => `${site.url}/prijzen`,
    about: () => `${site.url}/about`,
    contact: () => `${site.url}/contact`,
    producten: () => `${site.url}/producten`,
    blog: (slug?: string) => slug ? `${site.url}/blog/${slug}` : `${site.url}/blog`,
    gemeente: (slug: string) => `${site.url}/gemeente/${slug}`,
    vergunning: (type: string) => `${site.url}/vergunning/${type}`,
    provincie: (slug?: string) => slug ? `${site.url}/kosten-vooronderzoek-bestemmingsplan/${slug}` : `${site.url}/kosten-vooronderzoek-bestemmingsplan`,
    kennis: (slug: string) => `${site.url}/kennis/${slug}`,
    voorMakelaars: () => `${site.url}/voor-makelaars`,
    voorArchitecten: () => `${site.url}/voor-architecten`,
    voorHuiseigenaren: () => `${site.url}/voor-huiseigenaren`,
    privacy: () => `${site.url}/privacybeleid`,
    terms: () => `${site.url}/algemene-voorwaarden`,
    cookies: () => `${site.url}/cookiebeleid`,
    disclaimer: () => `${site.url}/disclaimer`,

    // App URLs
    login: () => `${site.appUrl}/login`,
    signup: () => `${site.appUrl}/signup`,
    chat: () => `${site.appUrl}/chat`,
    dashboard: () => `${site.appUrl}/dashboard`,

    // API URLs
    api: (path: string) => `${site.apiUrl}${path}`,
  }
}
