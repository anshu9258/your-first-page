import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { formatPostDate, posts } from "@/data/blog";

export const metadata: Metadata = {
  title: { absolute: "Blog | Website Development & SEO Guides | Your First Page" },
  description:
    "Guides on website development, SEO and digital marketing for businesses in Gorakhpur, from the team at Your First Page.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <main>
      <section className="mx-auto max-w-content px-8 pb-12 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Blog</p>
          <h1 className="max-w-[20ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            Guides for businesses getting online.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-content px-8 pb-16">
        <div className="grid grid-cols-1 gap-px border border-mist bg-mist md:grid-cols-2">
          {sorted.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col bg-paper p-8 transition-colors duration-300 hover:bg-white"
              >
                <time dateTime={post.publishedAt} className="mb-4 text-[12.5px] font-medium text-slate">
                  {formatPostDate(post.publishedAt)}
                </time>
                <h2 className="mb-3 font-display text-[22px] font-bold leading-snug">
                  {post.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-slate">{post.metaDescription}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold">
                  Read the guide
                  <ArrowRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
