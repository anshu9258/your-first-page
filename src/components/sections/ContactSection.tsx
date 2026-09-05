import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/data/site";

interface ContactSectionProps {
  source: string;
}

export function ContactSection({ source }: ContactSectionProps) {
  return (
    <section id="contact" className="mx-auto grid max-w-content gap-16 px-8 py-24 md:grid-cols-[0.9fr_1.1fr]">
      <Reveal>
        <p className="mb-3.5 text-sm font-semibold text-amber">Get in touch</p>
        <h2 className="mb-6 font-display text-[32px] font-bold">Tell us about your business.</h2>

        <div className="mb-6.5">
          <p className="mb-1 text-[12.5px] text-slate">Phone</p>
          <a href={`tel:${site.phoneHref}`} className="text-base font-semibold">
            {site.phone}
          </a>
        </div>
        <div className="mb-6.5">
          <p className="mb-1 text-[12.5px] text-slate">Email</p>
          <a href={`mailto:${site.email}`} className="text-base font-semibold">
            {site.email}
          </a>
        </div>
        <div className="mb-6.5">
          <p className="mb-1 text-[12.5px] text-slate">Address</p>
          <p className="text-base font-semibold">
            {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state}{" "}
            {site.address.postalCode}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <ContactForm source={source} />
      </Reveal>
    </section>
  );
}
