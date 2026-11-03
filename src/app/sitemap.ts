import type { MetadataRoute } from "next";

import { PROJECTS } from "@/src/lib/projects";
import { SITE_URL } from "@/src/lib/site";
import { SOLUTIONS } from "@/src/lib/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (SITE_URL?.trim() || "https://tecgensoft.com")
    .replace(/\/+$/, "");

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...SOLUTIONS.map((solution) => ({
      url: `${baseUrl}/solutions/${solution.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PROJECTS.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}