import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/data/site";

interface ContactSectionProps {
  source: string;
}

export function ContactSection({ source }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="mx-auto grid max-w-content gap-16 px-8 py-24 md:grid-cols-[0.9fr_1.1fr]"
    >
      <Reveal>
        <p className="mb-3.5 text-sm font-semibold text-amber">
          Get in touch
        </p>

        <h2 className="mb-6 font-display text-[32px] font-bold">
          Tell us about your business.
        </h2>

        <div className="mb-6.5">
          <p className="mb-1 text-[12.5px] text-slate">Phone</p>

          <a
            href={`tel:${site.phoneHref}`}
            className="text-base font-semibold"
          >
            {site.phone}
          </a>
        </div>

        <div className="mb-6.5">
          <p className="mb-1 text-[12.5px] text-slate">Email</p>

          <a
            href={`mailto:${site.email}`}
            className="text-base font-semibold"
          >
            {site.email}
          </a>
        </div>

        <div className="mb-8">
          <p className="mb-1 text-[12.5px] text-slate">Address</p>

          <p className="text-base font-semibold">
            {site.address.line1}, {site.address.line2},{" "}
            {site.address.city}, {site.address.state}{" "}
            {site.address.postalCode}
          </p>
        </div>

        {/* Google Map */}
        <div className="overflow-hidden rounded-2xl border border-mist">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.2250006725153!2d83.37906477366512!3d26.769096866250905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39914500239606c9%3A0x8e66596cbe5eda89!2sYour%20First%20Page!5e0!3m2!1sen!2sin!4v1788638602433!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Your First Page office location"
            className="block h-[320px] w-full sm:h-[400px] md:h-[450px]"
          />
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <ContactForm source={source} />
      </Reveal>
    </section>
  );
}