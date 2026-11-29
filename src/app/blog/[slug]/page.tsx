import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { RichText } from "@/components/blog/RichText";
import { CtaBand } from "@/components/sections/CtaBand";
import { formatPostDate, getPostBySlug, plainText, posts, type Block } from "@/data/blog";
import { site } from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const faqs = post.blocks.flatMap((b) => (b.type === "faq" ? [b] : []));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
          })),
        }
      : null;

  let faqNumber = 0;

  return (
    <main>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <article className="mx-auto max-w-[780px] px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <Link
            href="/blog"
            className="mb-6 inline-block text-sm font-semibold text-amber hover:underline"
          >
            ← All guides
          </Link>
          <h1 className="font-display text-[34px] font-bold leading-[1.1] sm:text-[46px]">
            {post.title}
          </h1>
          <time dateTime={post.publishedAt} className="mt-5 block text-[13.5px] text-slate">
            {formatPostDate(post.publishedAt)}
          </time>
        </Reveal>

        <div className="mt-10 space-y-5 text-[16.5px] leading-[1.75] text-ink-soft">
          {post.blocks.map((block, i) => {
            if (block.type === "faq") faqNumber += 1;
            return <BlockView key={i} block={block} faqNumber={faqNumber} />;
          })}
        </div>
      </article>

      <CtaBand />
    </main>
  );
}

function BlockView({ block, faqNumber }: { block: Block; faqNumber: number }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );

    case "h2":
      return (
        <h2 className="pt-6 font-display text-[26px] font-bold leading-tight text-ink sm:text-[32px]">
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3 className="pt-2 font-display text-[20px] font-bold text-ink">{block.text}</h3>
      );

    case "ul":
      return (
        <ul className="list-disc space-y-3 pl-6 marker:text-amber">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-amber">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <div className="-mx-2 overflow-x-auto px-2">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th
                    key={h}
                    className="border border-mist bg-amber-soft px-4 py-3 font-display text-[14.5px] font-bold text-ink"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`border border-mist bg-white px-4 py-3 align-top ${
                        c === 0 ? "font-semibold text-ink" : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "faq":
      return (
        <div className="pt-2">
          <h3 className="mb-2 font-display text-[19px] font-bold text-ink">
            {faqNumber}. {block.q}
          </h3>
          <p>
            <RichText text={block.a} />
          </p>
        </div>
      );
  }
}
