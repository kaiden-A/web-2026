import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const indexingOverride =
  process.env.ALLOW_INDEXING?.trim() || process.env.SITE_INDEXABLE?.trim();
const productionDeployment = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : isProduction;
const allowIndexing = indexingOverride
  ? indexingOverride === "true"
  : productionDeployment;

const markdownLink = (path: string) =>
  path
    ? `</llms.txt>; rel="llms", <${path}>; rel="alternate"; type="text/markdown"`
    : '</llms.txt>; rel="llms"';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Only send a robots header when the deployment is blocked. When
          // indexing is allowed, omitting the header lets page-level metadata
          // and the 404 noindex rule stay authoritative.
          ...(allowIndexing
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
          ...(isProduction
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
              ]
            : []),
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: markdownLink("/about.md"),
          },
        ],
      },
      {
        source: "/history",
        headers: [
          {
            key: "Link",
            value: markdownLink("/history.md"),
          },
        ],
      },
      {
        source: "/committee",
        headers: [
          {
            key: "Link",
            value: markdownLink("/committee.md"),
          },
        ],
      },
      {
        source: "/chapters",
        headers: [
          {
            key: "Link",
            value: markdownLink("/chapters.md"),
          },
        ],
      },
      {
        source: "/festival-rantau-2027",
        headers: [
          {
            key: "Link",
            value: markdownLink("/festival-rantau-2027.md"),
          },
        ],
      },
      {
        source: "/tickets",
        headers: [
          {
            key: "Link",
            value: markdownLink("/tickets.md"),
          },
        ],
      },
      {
        source: "/faq",
        headers: [
          {
            key: "Link",
            value: markdownLink("/faq.md"),
          },
        ],
      },
      {
        source: "/glossary",
        headers: [
          {
            key: "Link",
            value: markdownLink("/glossary.md"),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/404", permanent: true },
    ];
  },
};

export default nextConfig;
