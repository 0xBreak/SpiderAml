import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const dev = process.env.NODE_ENV !== "production";
// Google Analytics hosts are allowed only when a measurement id is configured (it loads only after consent, see Analytics.tsx)
const ga = !!process.env.NEXT_PUBLIC_GA_ID?.trim();

// Browser may talk only to us, to the testnet RPC for the send page, to Cloudflare Web Analytics, and load token icons.
const cspFor = (frameAncestors) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${ga ? " https://www.googletagmanager.com" : ""}${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  `connect-src 'self' https://sepolia-rollup.arbitrum.io https://cloudflareinsights.com${ga ? " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com" : ""}${dev ? " ws:" : ""}`,
  `frame-ancestors ${frameAncestors}`,
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");
const csp = cspFor("'none'");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // self-contained server bundle for the Docker image (node server.js)
  output: "standalone",
  distDir: process.env.NEXT_DIST_DIR || ".next",
  pageExtensions: ["ts", "tsx", "mdx"],
  experimental: {
    // trim barrel imports: lucide icons and recharts charts used across pages
    optimizePackageImports: ["lucide-react", "recharts"],
  },
  async redirects() {
    return [
      { source: "/aml", destination: "/token", permanent: true },
      { source: "/sanctions/frozen", destination: "/frozen", permanent: true },
      { source: "/en/sanctions/frozen", destination: "/en/frozen", permanent: true },
    ];
  },
  async headers() {
    return [
      // the logo is asked for again on every page: that request tells us a browser showed the page (see src/proxy.ts)
      {
        source: "/brand/icon-64.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          // the Cloudflare edge must not keep it either: every page load has to reach our server
          { key: "Cloudflare-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
      // a check, a query or a PDF is for one person: never an index entry
      { source: "/:path*", has: [{ type: "query", key: "address" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/:path*", has: [{ type: "query", key: "q" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/:path*/pdf", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      // research reports are standalone pages shown inside our own page (same origin only); the report file stays out of the index so the page ranks, not the bare file
      {
        source: "/reports/:path*",
        headers: [
          { key: "Content-Security-Policy", value: cspFor("'self'") },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

export default withNextIntl(createMDX({})(nextConfig));
