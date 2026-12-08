import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import AgencyFooter from "@/src/components/agency/AgencyFooter";
import AgencyHeader from "@/src/components/agency/AgencyHeader";
import AuroraBackground from "@/src/components/agency/AuroraBackground";
import BlogPostCard, {
  PostMeta,
} from "@/src/components/agency/blog/BlogPostCard";
import BlogPostContent from "@/src/components/agency/blog/BlogPostContent";
import BlogShareLinks from "@/src/components/agency/blog/BlogShareLinks";
import FinalCta from "@/src/components/agency/FinalCta";
import JsonLd from "@/src/components/agency/JsonLd";
import Reveal from "@/src/components/agency/Reveal";
import { StaggerGrid, StaggerItem } from "@/src/components/agency/StaggerGrid";
import { getBlogPost, getBlogPosts, getExcerpt } from "@/src/lib/blog";
import {
  AGENCY_OPEN_GRAPH,
  ORGANIZATION_REF,
  absoluteUrl,
} from "@/src/lib/site";

// posts are rendered on first visit, then cached and rebuilt at most every 5 minutes
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getBlogPost(id).catch(() => null);
  if (!post) return {};

  const description = getExcerpt(post.description, 160);
  const url = `/blog/${post.id}`;
  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...AGENCY_OPEN_GRAPH,
      type: "article",
      url,
      title: post.title,
      description,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      images: post.image ? [{ url: post.image, alt: post.title }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getBlogPost(id);
  if (!post) notFound();

  const morePosts = (await getBlogPosts())
    .filter((p) => p.id !== post.id)
    .slice(0, 3);
  const url = absoluteUrl(`/blog/${post.id}`);

  const jsonLd = {
    "@type": "BlogPosting",
    headline: post.title,
    description: getExcerpt(post.description, 160),
    image: post.image || undefined,
    datePublished: post.createdAt,
    dateModified: post.updatedAt ?? post.createdAt,
    url,
    mainEntityOfPage: url,
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#0a0a0a]">
      <JsonLd data={jsonLd} />
      <AuroraBackground />
      <AgencyHeader overlay />

      <main>
        <article className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36">
          <Reveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm text-neutral-400 transition hover:text-white"
            >
              <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" />
              সব Blog
            </Link>
            <h1 className="mt-6 text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.75rem]">
              {post.title}
            </h1>
            <PostMeta post={post} className="mt-4" />
          </Reveal>

          {post.image && (
            <Reveal
              delay={0.08}
              className="mx-auto mt-8 max-w-5xl px-4 sm:mt-10 sm:px-6 lg:px-8"
            >
              <div className="relative aspect-16/9 overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.75)] sm:rounded-3xl">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}

          <div className="mx-auto mt-10 max-w-3xl px-4 sm:mt-12 sm:px-6 lg:px-8">
            <BlogPostContent html={post.description} />

            {url && (
              <div className="mt-12 border-t border-white/10 pt-6">
                <BlogShareLinks url={url} title={post.title} />
              </div>
            )}
          </div>
        </article>

        {morePosts.length > 0 && (
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal className="flex items-end justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  আরও পড়ুন
                </h2>
                <Link
                  href="/blog"
                  className="text-sm font-medium text-indigo-200 transition hover:text-white"
                >
                  সব post দেখুন
                </Link>
              </Reveal>
              <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {morePosts.map((p) => (
                  <StaggerItem key={p.id} className="h-full">
                    <BlogPostCard post={p} titleAs="h3" />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>
        )}

        <FinalCta />
      </main>

      <AgencyFooter />
    </div>
  );
}
