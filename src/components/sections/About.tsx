import { Reveal } from "@/components/animations/Reveal";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-content gap-16 px-8 py-24 md:grid-cols-[0.85fr_1.15fr] md:items-start">
      <Reveal>
        <p className="font-display text-2xl font-semibold leading-snug">
          Officially launched on Rakshabandhan, built on <span className="text-amber">10+ years</span> of
          hands-on experience getting Gorakhpur businesses online.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mb-4.5 text-base text-slate">
          Your First Page is a Gorakhpur-based team focused on website development, SEO, and digital
          marketing. We work with businesses that want a website that actually brings in customers —
          not just one that looks fine sitting there.
        </p>
        <p className="mb-4.5 text-base text-slate">
          We specialise in custom website development, on-page and off-page SEO, and social media
          advertising, built around one goal: higher rankings, real engagement, and more conversions for
          the business paying for it.
        </p>

        <dl className="mt-7 flex flex-col border-t border-mist">
          <div className="flex items-center justify-between border-b border-mist py-4 text-[14.5px]">
            <dt className="text-slate">Based in</dt>
            <dd className="font-semibold">{site.facts.location}</dd>
          </div>
          <div className="flex items-center justify-between border-b border-mist py-4 text-[14.5px]">
            <dt className="text-slate">Experience</dt>
            <dd className="font-semibold">{site.facts.experience}</dd>
          </div>
          <div className="flex items-center justify-between border-b border-mist py-4 text-[14.5px]">
            <dt className="text-slate">Focus</dt>
            <dd className="font-semibold">{site.facts.focus}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
