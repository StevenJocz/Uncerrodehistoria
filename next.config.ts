import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: '6mb' } },
  async redirects() {
    return [
      { source: '/blog-1', destination: '/blog', permanent: true },
      { source: '/blog-1/f/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/ruta-de-caf%C3%A9', destination: '/ruta-de-cafe', permanent: true },
    ];
  },
};

export default nextConfig;
