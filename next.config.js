/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 540, 768, 880, 1080, 1280, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256, 384],
  },
};

module.exports = nextConfig;
