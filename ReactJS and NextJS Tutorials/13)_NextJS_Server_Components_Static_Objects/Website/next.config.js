/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img3.oastatic.com',
      },
    ],
  },
};

module.exports = nextConfig;
