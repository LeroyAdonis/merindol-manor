import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: [
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/postprocessing',
      'postprocessing',
      'gsap',
      'framer-motion',
    ],
  },
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.unsplash.com',
      },
      // Add your production image domains here
      // {
      //   protocol: 'https',
      //   hostname: 'merindolmanor.com',
      // },
      // {
      //   protocol: 'https',
      //   hostname: '*.merindolmanor.com',
      // },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: false,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      const splitChunks = config.optimization?.splitChunks;
      if (splitChunks && typeof splitChunks === 'object') {
        splitChunks.cacheGroups = {
          ...(splitChunks.cacheGroups || {}),
          three: {
            test: /[\/]node_modules[\/](three|@react-three|@react-three\/fiber|@react-three\/drei|@react-three\/postprocessing|postprocessing|three-stdlib|maath)[\/]/,
            name: 'three',
            chunks: 'all',
            priority: 30,
          },
          motion: {
            test: /[\/]node_modules[\/](gsap|framer-motion|lenis)[\/]/,
            name: 'motion',
            chunks: 'all',
            priority: 20,
          },
        };
      }
    }

    return config;
  },
};

export default nextConfig;
