import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static exports since Next.js image optimization needs a server
  },
  basePath: '/stylecraft-studio',
};

export default nextConfig;
