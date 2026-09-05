import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Website Development in Gorakhpur | SEO & Social Media Ads",
  description:
    "Website development in Gorakhpur made easy with Your First Page. Professional websites, SEO, and social media ads that grow your business.",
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
