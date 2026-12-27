import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects.js'
import { NextConfig } from 'next'
import { RemotePattern } from 'next/dist/shared/lib/image-config.js'

const NEXT_PUBLIC_SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...([NEXT_PUBLIC_SERVER_URL].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }) as RemotePattern[]),
    ],
    // Next.js 16 only allows quality 75 unless others are listed; ImageMedia uses 90
    qualities: [75, 90],
    // Uploaded media is loaded from localhost during local development
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
  },
  reactStrictMode: true,
  redirects,
  turbopack: {
    rules: {
      // Import *.svg files as React components
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}

export default withPayload(nextConfig)
