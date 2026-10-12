import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production SWC & React Compiler optimizations
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // Vercel Edge Image Optimization
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.21st.dev",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  // Experimental Package Tree-Shaking for faster TTI & smaller JS bundles
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  // Production HTTP Caching Headers for Vercel CDN
  async headers() {
    return [
      {
        source: "/:path*.(png|jpg|jpeg|gif|webp|avif|webm|ico|svg|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
