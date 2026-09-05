import { Reveal } from "@/components/animations/Reveal";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-content px-8">
        <Reveal className="mb-14 max-w-[640px]">
          <p className="mb-3.5 text-sm font-semibold text-amber">What we do</p>
          <h2 className="mb-4 font-display text-[28px] font-bold sm:text-[36px] lg:text-[42px]">
            Everything it takes to be found online.
          </h2>
          <p className="max-w-[52ch] text-[16.5px] text-slate">
            Design, development, and marketing under one roof — so the website and the strategy
            behind it are never working against each other.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-content px-8">
        <div className="grid grid-cols-1 gap-px border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
