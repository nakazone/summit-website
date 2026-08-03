import createMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/project-cost',
        destination: '/free-estimate',
        permanent: true,
      },
      {
        source: '/calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/',
        permanent: true,
      },
      {
        source: '/floor-customizer',
        destination: '/',
        permanent: true,
      },
      {
        source: '/reviews',
        destination: '/',
        permanent: true,
      },
      {
        source: '/services/hardwood-flooring',
        destination: '/services/hardwood-installation',
        permanent: true,
      },
      {
        source: '/floor-installation-:city',
        destination: '/flooring-installer-:city',
        permanent: true,
      },
      // Legacy / mistyped local URLs → real routes (folder `*- [city]` does not match hyphen URLs in App Router)
      {
        source: '/hardwood-flooring-:city',
        destination: '/service-areas/:city',
        permanent: false,
      },
      {
        source: '/floor-refinishing-:city',
        destination: '/service-areas/:city',
        permanent: false,
      },
      {
        source: '/flooring-installer-:city',
        destination: '/service-areas/:city',
        permanent: false,
      },
      { source: '/privacy', destination: '/policies', permanent: false },
      { source: '/terms', destination: '/policies', permanent: false },
    ]
  },
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co', pathname: '/**' },
      { protocol: 'https', hostname: 'www.duraseal.com', pathname: '/wp-content/uploads/**' },
    ],
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
})

export default withMDX(nextConfig)
