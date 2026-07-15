// apps/chat/src/lib/site.ts
// Site configuration for the chat app

import { createSiteConfig, createUrlHelpers } from '@repo/config'

// Create site config from Vite environment variables
export const site = createSiteConfig(import.meta.env as Record<string, string | undefined>)

// URL helpers for generating links
export const urls = createUrlHelpers(site)
