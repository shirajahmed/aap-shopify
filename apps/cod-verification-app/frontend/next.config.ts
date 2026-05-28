import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Required for Shopify embedded apps — allows framing from Shopify Admin
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Shopify compliance: allow embedding in Shopify Admin only
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors https://*.myshopify.com https://admin.shopify.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
