import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The "home" page is served at /
  async redirects() {
    return [{ source: '/home', destination: '/', permanent: false }]
  },
}

export default nextConfig
