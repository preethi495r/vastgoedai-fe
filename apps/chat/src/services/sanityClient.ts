/**
 * Sanity Client Configuration
 *
 * Configures the Sanity client for fetching blog content.
 */

import { createClient, type SanityClient } from '@sanity/client'
import imageUrlBuilder, { type SanityImageSource } from '@sanity/image-url'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

export const isSanityConfigured = !!(projectId && /^[a-z0-9-]+$/.test(projectId))

export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      useCdn: true,
      apiVersion: '2024-01-01',
    })
  : null

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null

/**
 * Generate optimized image URLs from Sanity image references
 */
export function urlFor(source: SanityImageSource) {
  if (!builder) return null
  return builder.image(source)
}
