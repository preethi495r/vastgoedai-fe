/**
 * Sanity Client Configuration for Next.js
 *
 * Configures the Sanity client for fetching blog content.
 * Uses NEXT_PUBLIC_ environment variables for client-side compatibility.
 */

import { createClient, type SanityClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

/**
 * Check if Sanity is configured
 */
export const isSanityConfigured = Boolean(projectId)

/**
 * Create Sanity client only if configured
 */
export const sanityClient: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      useCdn: true,
      apiVersion: '2024-01-01',
    })
  : null

/**
 * Generate optimized image URLs from Sanity image references
 */
export function urlFor(source: Parameters<ReturnType<typeof imageUrlBuilder>['image']>[0]) {
  if (!sanityClient) {
    throw new Error('Sanity client is not configured')
  }
  const builder = imageUrlBuilder(sanityClient)
  return builder.image(source)
}
