/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Either of these works — pick one:

    // 1) Simple allow-list
    // domains: ['plus.unsplash.com'],

    // 2) Fine-grained (protocol+host)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
    ],

    // If you're doing a static export (`next export`), uncomment:
    // unoptimized: true,
  },
};

export default nextConfig;
