import type { NextConfig } from 'next'

export default {
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  images: {
    localPatterns: [
      {
        pathname: '/assets/**',
        search: ''
      }
    ],
    remotePatterns: [
      {
        hostname: 'i.scdn.co'
      }
    ]
  }
} as NextConfig
