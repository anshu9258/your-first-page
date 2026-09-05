import { Reveal } from "@/components/animations/Reveal";
import { site } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-content scroll-mt-24 gap-10 px-5 py-16 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:scroll-mt-0 md:py-24 md:items-start"
    >
      <Reveal>
        <p className="font-display text-2xl font-semibold leading-snug">
          Officially launched on Rakshabandhan, built on{" "}
          <span className="text-amber">10+ years</span> of hands-on experience
          getting Gorakhpur businesses online.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mb-4.5 text-base text-slate">
          Your First Page is a Gorakhpur based team focused on website
          development, SEO and digital marketing. We work with businesses
          that want a website that actually brings in customers not just one
          that looks fine sitting there.
        </p>

        <p className="mb-4.5 text-base text-slate">
          We specialise in custom website development on-page and off-page
          SEO and social media advertising, built around one goal: higher
          rankings, real engagement and more conversions for the business
          paying for it.
        </p>

        <dl className="mt-6 flex flex-col border-t border-mist">
          <div className="grid grid-cols-[80px_1fr] items-center gap-4 border-b border-mist py-4 text-[14.5px] sm:flex sm:justify-between">
            <dt className="text-slate">Based in</dt>
            <dd className="text-right font-semibold">{site.facts.location}</dd>
          </div>

          <div className="grid grid-cols-[80px_1fr] items-center gap-4 border-b border-mist py-4 text-[14.5px] sm:flex sm:justify-between">
            <dt className="text-slate">Experience</dt>
            <dd className="text-right font-semibold">
              {site.facts.experience}
            </dd>
          </div>

          <div className="grid grid-cols-[80px_1fr] items-center gap-4 border-b border-mist py-4 text-[14.5px] sm:flex sm:justify-between">
            <dt className="text-slate">Focus</dt>
            <dd className="text-right font-semibold leading-snug">
              {site.facts.focus}
            </dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}