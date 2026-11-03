import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sources are already compressed WebP; cache the optimised variants for a year
    // so Vercel transforms each image once instead of on every revalidation.
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2200],
  },
};

export default nextConfig;
