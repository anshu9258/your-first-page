import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: {
    absolute: "Website Development & SEO Company in Gorakhpur | Your First Page",
  },
  description:
    "Grow your business with Your First Page, Gorakhpur's trusted digital marketing agency. Custom websites, Local SEO & Google Ads. Call for a free audit!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <ServicesGrid />
      <Process />
      <WhyChooseUs />
      <CtaBand />
      <ContactSection source="homepage" />
    </main>
  );
}
