// apps/marketing/src/lib/site.ts
// Site configuration for the marketing site

import { createSiteConfig, createUrlHelpers } from '@repo/config'

// Create site config from Next.js environment variables
export const site = createSiteConfig(process.env as Record<string, string | undefined>)

// URL helpers for generating links
export const urls = createUrlHelpers(site)
