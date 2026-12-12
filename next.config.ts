import type { NextConfig } from 'next'

const securityHeaders = [
  {
    key: 'Permissions-Policy',
    value: 'camera=(self), microphone=(), geolocation=()',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
]

const nextConfig: NextConfig = {
  // A self-contained server for the Docker image (oriel.mirrortry.com).
  output: 'standalone',
  // The Oriel catalogue's photos stay on the Shopify demo store's CDN.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.shopify.com', pathname: '/s/files/**' }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  turbopack: {
    // The extra catalogue LOCAL_CATALOG names (src/services/static/local-catalog-data.ts), else an empty one.
    resolveAlias: {
      '@local-catalog': `./${process.env.LOCAL_CATALOG ?? 'src/data/local-catalog.empty.json'}`,
    },
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
