import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";

import AgencyFooter from "@/src/components/agency/AgencyFooter";
import AgencyHeader from "@/src/components/agency/AgencyHeader";
import AuroraBackground from "@/src/components/agency/AuroraBackground";
import BlogPostCard from "@/src/components/agency/blog/BlogPostCard";
import FinalCta from "@/src/components/agency/FinalCta";
import JsonLd from "@/src/components/agency/JsonLd";
import Reveal from "@/src/components/agency/Reveal";
import { StaggerGrid, StaggerItem } from "@/src/components/agency/StaggerGrid";
import { getBlogPosts } from "@/src/lib/blog";
import {
  AGENCY_OPEN_GRAPH,
  ORGANIZATION_REF,
  SITE_NAME,
  absoluteUrl,
} from "@/src/lib/site";

// rebuilt at most every 5 minutes; admin saves revalidate it immediately
export const revalidate = 300;

const DESCRIPTION =
  "ব্যবসা অনলাইনে নেওয়া, website, e-commerce ও booking software নিয়ে Tecgen Soft-এর টিপস, গাইড ও আপডেট।";

export const metadata: Metadata = {
  title: "Blog",
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    ...AGENCY_OPEN_GRAPH,
    url: "/blog",
    title: `Blog | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  const jsonLd = {
    "@type": "Blog",
    name: `${SITE_NAME} Blog`,
    description: DESCRIPTION,
    url: absoluteUrl("/blog"),
    publisher: ORGANIZATION_REF,
    blogPost: posts.slice(0, 20).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.id}`),
      datePublished: post.createdAt,
      image: post.image || undefined,
    })),
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#0a0a0a]">
      <JsonLd data={jsonLd} />
      <AuroraBackground />
      <AgencyHeader overlay />

      <main>
        <section className="relative pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pt-36">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-indigo-200">
                <Newspaper className="size-3.5" />
                {SITE_NAME} Blog
              </span>
              <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-white sm:text-5xl">
                টিপস, গাইড ও{" "}
                <span className="bg-linear-to-r from-indigo-300 via-[#8F87FF] to-indigo-400 bg-clip-text text-transparent">
                  আপডেট
                </span>
              </h1>
              <p className="text-bn mx-auto mt-4 max-w-xl text-base text-neutral-400 sm:text-lg">
                {DESCRIPTION}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {featured ? (
              <>
                <Reveal>
                  <BlogPostCard post={featured} featured />
                </Reveal>

                {rest.length > 0 && (
                  <StaggerGrid className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <StaggerItem key={post.id} className="h-full">
                        <BlogPostCard post={post} />
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                )}
              </>
            ) : (
              <Reveal className="glass mx-auto max-w-xl rounded-3xl p-8 text-center sm:p-10">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#3D2EF9]/30 bg-[#3D2EF9]/15 text-indigo-200">
                  <Newspaper className="size-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-white">
                  শীঘ্রই নতুন লেখা আসছে
                </h2>
                <p className="text-bn mt-2 text-sm text-neutral-400">
                  এখনো কোনো post publish করা হয়নি। ততক্ষণ আমাদের ready-made
                  solution গুলো দেখে নিন।
                </p>
                <Link
                  href="/#solutions"
                  className="group mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-[#0a0a0a] transition hover:-translate-y-0.5 hover:bg-neutral-200"
                >
                  Solutions দেখুন
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            )}
          </div>
        </section>

        <FinalCta />
      </main>

      <AgencyFooter />
    </div>
  );
}
