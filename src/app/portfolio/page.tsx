import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: {
    absolute: "Our Work & Website Design Portfolio | Your First Page Gorakhpur",
  },
  description:
    "Check out live websites, SEO rankings, and digital marketing projects delivered by Your First Page for businesses in Gorakhpur and across India.",
  alternates: { canonical: "/portfolio" },
};

// Revalidate periodically rather than on every request, since portfolio
// entries change infrequently.
export const revalidate = 3600;

export default async function PortfolioPage() {
  // Requires DATABASE_URL to be configured and `prisma migrate` run.
  // Returns an empty array (and the empty state below) until real,
  // verified projects are added — nothing here is fabricated.
  const projects = await prisma.portfolioProject
    .findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
    })
    .catch(() => []);

  return (
    <main>
      <section className="mx-auto max-w-content px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Portfolio</p>
          <h1 className="max-w-[20ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            Recent work.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-content px-8 pb-24">
        {projects.length === 0 ? (
          <Reveal>
            <div className="border-t border-mist py-14 text-center">
              <p className="mx-auto max-w-[48ch] text-[15px] text-slate">
                We&apos;re adding verified case studies here as projects are completed. In the
                meantime, get in touch and we&apos;re happy to share examples directly.
              </p>
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.id} className="border-t border-mist pt-5">
                  {project.imageUrl && (
                    <div className="mb-4 aspect-[4/3] overflow-hidden rounded-sm bg-mist">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        width={480}
                        height={360}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <h3 className="mb-1.5 font-display text-lg font-bold">{project.title}</h3>
                  {project.industry && <p className="mb-2 text-[13px] text-slate">{project.industry}</p>}
                  <p className="text-[14.5px] text-slate">{project.description}</p>
                  {project.resultsNote && (
                    <p className="mt-2 text-[14.5px] font-semibold text-ink">{project.resultsNote}</p>
                  )}
                </article>
              ))}
            </div>
          </Reveal>
        )}
      </section>

      <CtaBand />
    </main>
  );
}
