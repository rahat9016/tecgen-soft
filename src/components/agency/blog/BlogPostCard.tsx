import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Newspaper } from "lucide-react";

import {
  type BlogPost,
  formatBlogDate,
  getExcerpt,
  getReadingMinutes,
} from "@/src/lib/blog";

export function PostMeta({
  post,
  className = "",
}: {
  post: BlogPost;
  className?: string;
}) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 sm:text-sm ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-3.5" />
        <time dateTime={post.createdAt}>{formatBlogDate(post.createdAt)}</time>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="size-3.5" />
        {getReadingMinutes(post.description)} min read
      </span>
    </p>
  );
}

/** `featured`: wide card with the cover beside the text — used for the newest post. */
export default function BlogPostCard({
  post,
  featured = false,
  titleAs: Title = "h2",
}: {
  post: BlogPost;
  featured?: boolean;
  titleAs?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className={`glass group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/7 ${
        featured
          ? "rounded-3xl lg:grid lg:grid-cols-[1.15fr_1fr]"
          : "rounded-2xl"
      }`}
    >
      <div
        className={`relative overflow-hidden border-white/10 ${
          featured
            ? "aspect-16/9 border-b lg:aspect-auto lg:min-h-80 lg:border-r lg:border-b-0"
            : "aspect-16/10 border-b"
        }`}
      >
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 680px, 100vw"
                : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover brightness-90 transition duration-500 group-hover:scale-[1.03] group-hover:brightness-100"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-[#3D2EF9]/20 via-white/3 to-transparent text-indigo-200/60">
            <Newspaper className="size-10" />
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col ${
          featured ? "p-6 sm:p-8 lg:justify-center lg:p-10" : "p-5 sm:p-6"
        }`}
      >
        <PostMeta post={post} />
        <Title
          className={`mt-3 line-clamp-2 font-semibold tracking-tight text-balance text-white ${
            featured ? "text-2xl sm:text-3xl" : "text-lg"
          }`}
        >
          {post.title}
        </Title>
        <p
          className={`text-bn mt-2 text-neutral-400 ${
            featured
              ? "line-clamp-4 text-[15px] sm:text-base"
              : "line-clamp-3 text-sm"
          }`}
        >
          {getExcerpt(post.description, featured ? 260 : 150)}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-indigo-200 transition group-hover:text-white">
          পুরোটা পড়ুন
          <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
