import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "About Your First Page | Top Digital Marketing Agency in Gorakhpur",
  },
  description:
    "Learn about Your First Page, a results-driven web design and SEO agency based in Gorakhpur helping local businesses dominate Google search.",
  alternates: { canonical: "/about-us" },
};

const journey = [
  {
    title: "Where we started",
    body: "Your First Page was officially launched on Rakshabandhan, built on years of hands-on experience already helping Gorakhpur businesses get online before the agency had a name of its own.",
  },
  {
    title: "What we do",
    body: "We work across website development, SEO, and digital marketing helping startups, small businesses, and larger enterprises build a presence that actually brings in customers.",
  },
  {
    title: "How we work",
    body: "Affordable, customised solutions rather than one size fits all packages and long-term support after launch not a handoff the day the site goes live.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-content px-8 pb-16 pt-40 md:pt-44">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">About Your First Page</p>
          <h1 className="max-w-[18ch] font-display text-[36px] font-bold leading-[1.08] sm:text-[48px]">
            A Gorakhpur team that&apos;s been doing this for over 10 years.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-content px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {journey.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="border-t border-mist pt-5.5">
                <h3 className="mb-2.5 font-display text-[19px] font-bold">{item.title}</h3>
                <p className="text-[15px] text-slate">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-content px-8">
          <Reveal>
            <p className="mb-3.5 text-sm font-semibold text-amber">Our mission</p>
            <p className="max-w-[52ch] font-display text-[26px] font-semibold leading-snug sm:text-[32px]">
              Help businesses in {site.facts.location} establish a real, working online presence —
              not just a website that exists.
            </p>
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <CtaBand />
    </main>
  );
}
