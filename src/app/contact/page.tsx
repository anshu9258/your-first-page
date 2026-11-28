import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Your First Page | Digital Marketing & Web Agency in Gorakhpur",
  },
  description:
    "Get in touch with Your First Page in Gorakhpur for website development, SEO, and Google Business Profile management. Call or visit our office today.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-content px-8 pb-8 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Contact</p>
          <h1 className="max-w-[20ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            Let&apos;s talk about your business.
          </h1>
        </Reveal>
      </section>
      <ContactSection source="contact-page" />
    </main>
  );
}
