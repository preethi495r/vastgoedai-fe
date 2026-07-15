import type { NextConfig } from 'next'

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.vastgoedai.com'

const nextConfig: NextConfig = {
  // Allow images from external domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },

  // Redirects for app routes
  async redirects() {
    return [
      {
        source: '/login',
        destination: `${appUrl}/login`,
        permanent: true,
      },
      {
        source: '/signup',
        destination: `${appUrl}/signup`,
        permanent: true,
      },
      {
        source: '/chat',
        destination: `${appUrl}/chat`,
        permanent: true,
      },
      {
        source: '/dashboard',
        destination: `${appUrl}/dashboard`,
        permanent: true,
      },
      // Legacy /provincie URLs → renamed for SEO
      {
        source: '/provincie',
        destination: '/kosten-vooronderzoek-bestemmingsplan',
        permanent: true,
      },
      {
        source: '/provincie/:slug',
        destination: '/kosten-vooronderzoek-bestemmingsplan/:slug',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
