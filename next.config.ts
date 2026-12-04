import type { NextConfig } from "next";
import { GO_LINKS } from "./lib/go-links";

const nextConfig: NextConfig = {
  serverExternalPackages: ["puppeteer-core", "@sparticuz/chromium"],
  // Vercel NFT skips non-JS assets; Chromium's bin/ must be forced into the PDF function.
  outputFileTracingIncludes: {
    "/api/download-report-pdf": [
      "./node_modules/@sparticuz/chromium/bin/**",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
  async redirects() {
    return [
      ...GO_LINKS.map((link) => ({
        source: `/go/${link.slug}`,
        destination: `/?utm_source=${encodeURIComponent(link.utm_source)}&utm_medium=${encodeURIComponent(link.utm_medium)}&utm_campaign=${encodeURIComponent(link.utm_campaign)}`,
        permanent: false,
      })),
      {
        source: "/261005-landing",
        destination: "/",
        permanent: true,
      },
      {
        source: "/261005-gameplan",
        destination: "/",
        permanent: true,
      },
      {
        source: "/261005-story-section",
        destination: "/",
        permanent: true,
      },
      {
        source: "/gouti/landing",
        destination: "/",
        permanent: false,
      },
      {
        source: "/gouti/form",
        destination: "/form",
        permanent: false,
      },
      {
        source: "/gouti/building",
        destination: "/building",
        permanent: false,
      },
      {
        source: "/gouti/report-animation",
        destination: "/building",
        permanent: false,
      },
      {
        source: "/animation",
        destination: "/building",
        permanent: false,
      },
      {
        source: "/reviews",
        destination: "/",
        permanent: false,
      },
      {
        source: "/261005-checkout-preview",
        destination: "/gouti/checkout-preview",
        permanent: true,
      },
      {
        source: "/261005-report-preview",
        destination: "/gouti/report-preview",
        permanent: true,
      },
      {
        source: "/gouti/report-animation2",
        destination: "/building",
        permanent: true,
      },
      {
        source: "/gouti/report-animation3",
        destination: "/building",
        permanent: true,
      },
      {
        source: "/gouti/checkout-preview2",
        destination: "/gouti/checkout-preview",
        permanent: true,
      },
      {
        source: "/gouti/landing2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/gouti/story-section",
        destination: "/",
        permanent: true,
      },
      {
        source: "/landing2/blog",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/landing2/blog/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/blog/you-dont-need-a-niche",
        destination: "/blog/your-blueprint-to-start-on-social-media",
        permanent: true,
      },
      {
        source: "/gouti/blog/you-dont-need-a-niche",
        destination: "/gouti/blog/your-blueprint-to-start-on-social-media",
        permanent: true,
      },
      {
        source: "/landing2/blog/you-dont-need-a-niche",
        destination: "/blog/your-blueprint-to-start-on-social-media",
        permanent: true,
      },
      {
        source: "/landing2/policies",
        destination: "/policies",
        permanent: true,
      },
      {
        source: "/landing2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/form2",
        destination: "/form",
        permanent: true,
      },
      {
        source: "/form2/:path*",
        destination: "/form/:path*",
        permanent: true,
      },
      {
        source: "/gouti/blueprint",
        destination: "/blueprint",
        permanent: true,
      },
      {
        source: "/signin2",
        destination: "/signin",
        permanent: true,
      },
      {
        source: "/report-export",
        destination: "/blueprint-export",
        permanent: true,
      },
      {
        source: "/report-export/:path*",
        destination: "/blueprint-export/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
