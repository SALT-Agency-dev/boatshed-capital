import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  // The home page reads content/*.yaml at request time while the site is in
  // coming-soon mode, so make sure those files ship with the server function.
  outputFileTracingIncludes: {
    '/': ['./content/**/*'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
