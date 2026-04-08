/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'videos.pexels.com' },
      { protocol: 'https', hostname: 'ecimg.cafe24img.com' },
      { protocol: 'https', hostname: 'file.cafe24cos.com' },
      { protocol: 'https', hostname: 'droasislab.com' },
    ],
  },
};
module.exports = nextConfig;
