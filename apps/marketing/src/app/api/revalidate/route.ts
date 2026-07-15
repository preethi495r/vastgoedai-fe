import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

// Sanity webhook payload structure
interface SanityWebhookPayload {
  _type: string
  _id: string
  slug?: { current: string }
  // For references that might trigger cascade revalidation
  province?: { _ref: string }
  municipality?: { _ref: string }
  category?: { _ref: string }
}

// Map Sanity document types to their URL paths
const typeToPathMap: Record<string, (slug: string) => string> = {
  municipality: (slug) => `/gemeente/${slug}`,
  province: (slug) => `/kosten-vooronderzoek-bestemmingsplan/${slug}`,
  permitType: (slug) => `/vergunning/${slug}`,
  knowledgeArticle: (slug) => `/kennis/${slug}`,
  post: (slug) => `/blog/${slug}`,
  landingPage: (slug) => (slug === 'home' ? '/' : `/${slug}`),
}

// Index pages to revalidate when content of a type changes
const typeToIndexPages: Record<string, string[]> = {
  municipality: ['/gemeente'],
  province: ['/kosten-vooronderzoek-bestemmingsplan'],
  permitType: ['/vergunning'],
  knowledgeArticle: ['/kennis'],
  post: ['/blog'],
  testimonial: ['/'],
  faqItem: ['/'],
}

export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret
    const secret = request.headers.get('x-sanity-webhook-secret')
    const expectedSecret = process.env.SANITY_WEBHOOK_SECRET

    if (!expectedSecret) {
      console.error('SANITY_WEBHOOK_SECRET environment variable not set')
      return NextResponse.json(
        { message: 'Server configuration error' },
        { status: 500 }
      )
    }

    if (secret !== expectedSecret) {
      console.error('Invalid webhook secret received')
      return NextResponse.json(
        { message: 'Invalid secret' },
        { status: 401 }
      )
    }

    const body: SanityWebhookPayload = await request.json()
    const { _type, slug } = body

    const revalidatedPaths: string[] = []

    // Revalidate the specific page if it has a slug
    if (slug?.current && typeToPathMap[_type]) {
      const path = typeToPathMap[_type](slug.current)
      revalidatePath(path)
      revalidatedPaths.push(path)
    }

    // Revalidate related index pages
    const indexPages = typeToIndexPages[_type]
    if (indexPages) {
      for (const indexPath of indexPages) {
        revalidatePath(indexPath)
        revalidatedPaths.push(indexPath)
      }
    }

    // Handle cascade revalidation for related content
    // When a province is updated, revalidate its municipalities listing
    if (_type === 'province' && slug?.current) {
      revalidatePath('/gemeente')
      revalidatedPaths.push('/gemeente')
    }

    // When a municipality is updated, revalidate its province page
    if (_type === 'municipality' && body.province?._ref) {
      // We can't easily get the province slug from just the ref,
      // so we revalidate all province pages
      revalidatePath('/kosten-vooronderzoek-bestemmingsplan', 'layout')
      revalidatedPaths.push('/kosten-vooronderzoek-bestemmingsplan/*')
    }

    console.log(`Revalidated paths for ${_type}:`, revalidatedPaths)

    return NextResponse.json({
      revalidated: true,
      type: _type,
      paths: revalidatedPaths,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json(
      { message: 'Error processing webhook', error: String(error) },
      { status: 500 }
    )
  }
}

// Allow GET for health check
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    endpoint: 'sanity-revalidate',
    timestamp: new Date().toISOString(),
  })
}
