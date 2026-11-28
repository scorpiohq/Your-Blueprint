import type { MetadataRoute } from "next";

/** Canonical public domain for SEO (not the Vercel preview URL). */
const SITE_URL = "https://your-blueprint.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/blueprint",
          "/progress",
          "/prompt",
          "/blueprint-export",
          "/gouti",
          "/261005-",
          "/landing2",
          "/form2",
          "/signin2",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
