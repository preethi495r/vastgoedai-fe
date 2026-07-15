// apps/marketing/src/lib/use-site.ts
// Client-safe site configuration hook that prevents hydration mismatches

'use client'

import { useState, useEffect } from 'react'
import { createSiteConfig, createUrlHelpers, type SiteConfig } from '@repo/config'

// Static default values used for initial render (must match between server and client)
const DEFAULT_CONFIG: SiteConfig = {
  name: 'vastgoedai',
  tagline: 'AI-gestuurde vergunningscheck',
  companyName: 'vastgoedai B.V.',
  url: '',
  appUrl: '',
  apiUrl: '',
}

const defaultUrls = createUrlHelpers(DEFAULT_CONFIG)

/**
 * Hook that provides site configuration with hydration-safe defaults.
 * Returns consistent values during SSR and initial hydration,
 * then updates to actual env values after mount.
 */
export function useSite() {
  const [site, setSite] = useState<SiteConfig>(DEFAULT_CONFIG)
  const [urls, setUrls] = useState(defaultUrls)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // After mount, use actual environment values
    const envSite = createSiteConfig({
      NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
      NEXT_PUBLIC_SITE_TAGLINE: process.env.NEXT_PUBLIC_SITE_TAGLINE,
      NEXT_PUBLIC_COMPANY_NAME: process.env.NEXT_PUBLIC_COMPANY_NAME,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    })
    setSite(envSite)
    setUrls(createUrlHelpers(envSite))
    setMounted(true)
  }, [])

  return { site, urls, mounted }
}
