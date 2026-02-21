/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@fbc/types', '@fbc/brand-schema'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/**',
      },
    ],
  },
};

module.exports = nextConfig;
