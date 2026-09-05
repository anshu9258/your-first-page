import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { getServiceBySlug, services } from "@/data/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const faqSchema =
    service.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return (
    <main>
      {faqSchema && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="mx-auto max-w-content px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <nav className="mb-6 text-sm text-slate" aria-label="Breadcrumb">
            <Link href="/services" className="hover:text-ink">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{service.title}</span>
          </nav>
          <Icon size={28} className="mb-5 text-amber" strokeWidth={1.75} aria-hidden />
          <h1 className="mb-5 max-w-[22ch] font-display text-[34px] font-bold leading-[1.1] sm:text-[46px]">
            {service.title}
          </h1>
          <p className="max-w-[60ch] text-lg text-slate">{service.description}</p>
        </Reveal>
      </section>

      {/* Features & benefits */}
      <section className="mx-auto max-w-content grid grid-cols-1 gap-14 px-8 py-16 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-5 font-display text-xl font-bold">What&apos;s included</h2>
          <ul className="flex flex-col gap-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-[15px] text-slate">
                <Check size={18} className="mt-0.5 flex-shrink-0 text-amber" />
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-5 font-display text-xl font-bold">Why it matters</h2>
          <ul className="flex flex-col gap-3">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-[15px] text-slate">
                <Check size={18} className="mt-0.5 flex-shrink-0 text-amber" />
                {benefit}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section className="bg-ink py-20 text-white">
          <div className="mx-auto max-w-content px-8">
            <Reveal>
              <h2 className="mb-10 font-display text-2xl font-bold">Frequently asked questions</h2>
            </Reveal>
            <Reveal>
              <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">
                {service.faq.map((item) => (
                  <details key={item.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-display text-[17px] font-semibold">
                      {item.question}
                      <span className="ml-4 text-amber transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-[65ch] text-[15px] text-[#B7BECC]">{item.answer}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Related services */}
      <section className="mx-auto max-w-content px-8 py-16">
        <Reveal>
          <h2 className="mb-8 font-display text-xl font-bold">Related services</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="border-t border-mist pt-4 text-[15px] font-semibold transition-colors hover:text-amber"
              >
                {r.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </main>
  );
}
