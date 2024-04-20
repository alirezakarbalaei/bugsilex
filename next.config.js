/** @type {import('next').NextConfig} */
const path = require('path');
 
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client','bcrypt']
  },
    sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;