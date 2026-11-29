import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { DubaiLeadSection } from "@/components/sections/DubaiLeadSection";
import { dubaiOffice, dubaiServices } from "@/data/dubai";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Your First Page Dubai | Website Development & SEO Services in Dubai",
  },
  description:
    "Your First Page now serves businesses in Dubai. Website development, SEO and digital marketing for businesses across Dubai and the UAE.",
  alternates: {
    canonical: "/dubai",
    languages: { "en-IN": "/", "en-AE": "/dubai", "x-default": "/" },
  },
};

// LocalBusiness schema for Dubai. No street address yet, so it describes the
// service area instead of a postal address. Add `address` once the office is confirmed.
const dubaiSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Your First Page Dubai",
  url: `${site.url}/dubai`,
  telephone: site.phone,
  email: site.email,
  description:
    "Website development, SEO and digital marketing services for businesses in Dubai, UAE.",
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  parentOrganization: { "@type": "LocalBusiness", name: site.name, url: site.url },
  sameAs: [site.social.facebook, site.social.instagram, site.social.youtube],
  makesOffer: dubaiServices.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title },
  })),
};

export default function DubaiPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dubaiSchema) }}
      />
      <section className="mx-auto max-w-content px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Your First Page Dubai</p>
          <h1 className="max-w-[20ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            Websites and digital marketing for businesses in Dubai.
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16.5px] text-slate">
            Our Dubai office brings the same work we&apos;ve done for over 10 years to businesses
            across the UAE.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Get a Free Consultation</Button>
            <Button href={`https://wa.me/${dubaiOffice.whatsappNumber}`} variant="ghost">
              Talk on WhatsApp
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-content px-8">
          <Reveal className="mb-12 max-w-[640px]">
            <p className="mb-3.5 text-sm font-semibold text-amber">Services in Dubai</p>
            <h2 className="font-display text-[28px] font-bold sm:text-[36px]">
              What we offer in Dubai.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-px border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-3">
            {dubaiServices.map((service, i) => {
              const Icon = service.icon;
              return (
              <Reveal key={service.title} delay={i * 0.05}>
                <div className="h-full bg-paper p-8">
                  <span className="mb-5 block text-[12.5px] font-medium text-slate">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon size={22} className="mb-4 text-amber" strokeWidth={1.75} aria-hidden />
                  <h3 className="mb-2.5 font-display text-[19px] font-bold">{service.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-slate">
                    {service.description}
                  </p>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <DubaiLeadSection />

      <CtaBand />
    </main>
  );
}
