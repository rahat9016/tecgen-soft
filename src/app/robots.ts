import type { MetadataRoute } from "next";

import { SITE_URL } from "@/src/lib/site";

// Admin panels, auth and API routes are private. The demo apps stay crawlable so bots can read
// their `noindex` (set in each demo layout) and still follow links back to the agency pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin",
        "/auth/",
        "/gadgets/admin",
        "/hotel-management/admin",
        "/turf/admin",
      ],
    },
    sitemap: SITE_URL ? `${SITE_URL}/sitemap.xml` : undefined,
  };
}
