import { cache } from "react";

import type { IBlog } from "@/src/components/blogs/types";
import { baseURL } from "@/src/config/envConfig";
import { StatusType } from "@/src/types/common/common";

/**
 * Public blog data for the agency site, read on the server from the same `/blog` API the admin
 * panel writes to. Pages built from it revalidate every few minutes; admin saves also revalidate
 * them right away (see `src/actions/revalidateBlog.ts`).
 */
export type BlogPost = IBlog & { updatedAt?: string };

const REVALIDATE_SECONDS = 300;
const TIMEOUT_MS = 8000;

/** `null` when the API answers 4xx (missing or bad id); throws when it is down or answers 5xx. */
async function request<T>(path: string): Promise<T | null> {
  const res = await fetch(`${baseURL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS, tags: ["blog"] },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status >= 400 && res.status < 500) return null;
  if (!res.ok) throw new Error(`Blog API answered ${res.status} for ${path}`);

  const body = (await res.json()) as { data?: T };
  return body.data ?? null;
}

/**
 * Every published post, newest first. Never throws: when the API can't be reached (e.g. during a
 * build without network access) the blog shows its empty state until the next revalidation.
 */
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  try {
    const posts = await request<BlogPost[]>(
      `/blog?status=${StatusType.ACTIVE}&sortOrder=desc`
    );
    return Array.isArray(posts) ? posts : [];
  } catch (error) {
    console.error("[blog] could not load posts:", error);
    return [];
  }
});

/** A single published post; `null` when it doesn't exist or is still a draft (inactive). */
export const getBlogPost = cache(
  async (id: string): Promise<BlogPost | null> => {
    const post = await request<BlogPost>(`/blog/${encodeURIComponent(id)}`);
    return post?.status === StatusType.ACTIVE ? post : null;
  }
);

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

/** Editor HTML → one line of plain text, for excerpts, meta descriptions and reading time. */
export function toPlainText(html: string) {
  return (html ?? "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|li|h[1-6]|blockquote|div)>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
      if (entity[0] !== "#")
        return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
      const code =
        entity[1].toLowerCase() === "x"
          ? parseInt(entity.slice(2), 16)
          : parseInt(entity.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/** First `max` characters of the post, cut at a word boundary. */
export function getExcerpt(html: string, max = 160) {
  const text = toPlainText(html);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

export function getReadingMinutes(html: string) {
  const words = toPlainText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** "8 Dec 2026", in Dhaka time so a late-night post shows the date readers saw it published. */
export function formatBlogDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}
