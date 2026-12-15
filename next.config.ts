import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Optimize barrel imports — eliminates 200-800ms cold start cost per library
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons", "@phosphor-icons/react"],
  },

  // Image optimization: serve AVIF + WebP automatically
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    deviceSizes: [384, 480, 576, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compress responses on Vercel edge
  compress: true,

  // Enable Turbopack configuration to silence Webpack warning in dev mode
  turbopack: {},

  // Security + performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevent MIME sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Prevent clickjacking
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Force HTTPS for 1 year, include subdomains
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Control referrer info
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Disable FLoC / Topics API
          { key: "Permissions-Policy", value: "interest-cohort=()" },
        ],
      },
      // Long-cache static assets in public/
      {
        source: "/(.*)\\.(webp|png|jpg|jpeg|svg|ico|woff2|woff)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Ensure llms.txt and llms-full.txt are served with UTF-8 text/plain
      {
        source: "/llms(.*)\\.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  // 301 Permanent Redirects to eliminate duplicate URLs & consolidate link equity
  async redirects() {
    return [
      {
        source: "/private-driver",
        destination: "/en/private-driver-morocco",
        statusCode: 301,
      },
      {
        source: "/:lang(en|fr|es)/private-driver",
        destination: "/:lang/private-driver-morocco",
        statusCode: 301,
      },
      {
        source: "/:lang(en|fr|es)/private-driver/:path*",
        destination: "/:lang/private-driver-morocco",
        statusCode: 301,
      },
      // "private-driver-sale" read as "for sale" in English; the Salé page now lives at private-driver-rabat-sale
      {
        source: "/:lang(en|fr|es)/private-driver-sale",
        destination: "/:lang/private-driver-rabat-sale",
        statusCode: 301,
      },
      // Consolidate transfer URLs missing -transfer suffix to canonical -transfer URLs
      {
        source: "/:lang(en|fr|es)/transfers/:slug((?!.*-transfer$).*)",
        destination: "/:lang/transfers/:slug-transfer",
        statusCode: 301,
      },
      {
        source: "/transfers/:slug((?!.*-transfer$).*)",
        destination: "/en/transfers/:slug-transfer",
        statusCode: 301,
      },
      {
        source: "/transfers/:slug(.*-transfer)",
        destination: "/en/transfers/:slug",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
