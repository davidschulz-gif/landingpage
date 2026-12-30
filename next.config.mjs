import createNextIntlPlugin from 'next-intl/plugin'

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', '@tabler/icons-react'],
    optimizeCss: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [90, 75, 60],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'typus.ai',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        port: '',
        pathname: '/typusai/**',
      },
      {
        protocol: 'https',
        hostname: 'prai-vision.s3.eu-central-1.amazonaws.com',
        port: '',
        pathname: '/industryImageBeforeAfter/**',
      },
      {
        protocol: 'https',
        hostname: 'typus-ai.s3.eu-central-1.amazonaws.com',
        port: '',
        pathname: '/landingpage/public/**',
      },
      {
        protocol: 'https',
        hostname: 'prai-vision.s3.eu-central-1.amazonaws.com',
        port: '',
        pathname: '/templates/**',
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  async headers() {
    return [
      {
        source: '/:folder(testimonials|upscale-images|videos|image_templates|carousel2|logo|features|blog|team)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
