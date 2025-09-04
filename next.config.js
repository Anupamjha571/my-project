/* eslint-disable import/no-extraneous-dependencies */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  images: {
    domains: [
      'kredmint-dev-doc.s3.amazonaws.com',
      'kredmint-public.s3.ap-south-1.amazonaws.com',
      'storage.googleapis.com',
      'static.mobikwik.com',
    ],
  },
  env: {
    NEXT_PUBLIC_ACTUAL_ENV: process.env.ENV || 'prod',
  },
  eslint: {
    // dirs: ['.'],
    ignoreDuringBuilds: true,
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
  poweredByHeader: false,
  trailingSlash: true,
  basePath: '',
  // The starter code load resources from `public` folder with `router.basePath` in React components.
  // So, the source code is "basePath-ready".
  // You can remove `basePath` if you don't need it.
  reactStrictMode: false,
  swcMinify: true,
  output: 'standalone',
  async headers() {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=3600; includeSubDomains',
          },
          {
            key: 'Cache-Control',
            value: 'max-age=3600',
          },
        ],
      },
    ];
  },
});
