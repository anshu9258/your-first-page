import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Digital Marketing, Web Development & SEO Services in Gorakhpur",
  description:
    "Explore full-stack digital marketing services in Gorakhpur by Your First Page—Website Development, Local SEO, Google Ads, and Social Media Management.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <section className="mx-auto max-w-content px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Services</p>
          <h1 className="max-w-[22ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            Everything it takes to build and grow your online presence.
          </h1>
        </Reveal>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-content px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-px border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
