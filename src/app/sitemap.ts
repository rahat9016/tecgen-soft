import type { MetadataRoute } from "next";

import { PROJECTS } from "@/src/lib/projects";
import { SITE_URL } from "@/src/lib/site";
import { SOLUTIONS } from "@/src/lib/solutions";

// Indexable agency pages only. A sitemap needs absolute URLs, so it stays empty until
// NEXT_PUBLIC_BASE_URL is set at build time.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];

  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...SOLUTIONS.map((s) => ({
      url: `${SITE_URL}/solutions/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
