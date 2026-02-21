/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@fbc/types', '@fbc/brand-schema'],
  // Allow HMR requests from localhost variants used by the dev server
  allowedDevOrigins: ['localhost', '127.0.0.1', '::1'],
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
