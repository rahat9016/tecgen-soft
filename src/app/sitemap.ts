import type { MetadataRoute } from "next";

import { getBlogPosts } from "@/src/lib/blog";
import { PROJECTS } from "@/src/lib/projects";
import { SITE_URL } from "@/src/lib/site";
import { SOLUTIONS } from "@/src/lib/solutions";

// blog posts come from the API, so rebuild hourly (admin saves also revalidate it right away)
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (SITE_URL?.trim() || "https://tecgensoft.com").replace(
    /\/+$/,
    ""
  );
  const posts = await getBlogPosts();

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
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.id}`,
      lastModified: post.updatedAt ?? post.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
