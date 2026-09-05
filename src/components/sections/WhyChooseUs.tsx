import { Reveal } from "@/components/animations/Reveal";
import { whyChooseUs } from "@/data/process";

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-content px-8 py-24">
      <Reveal className="mb-14 max-w-[640px]">
        <p className="mb-3.5 text-sm font-semibold text-amber">Why Your First Page</p>
        <h2 className="font-display text-[28px] font-bold sm:text-[36px] lg:text-[42px]">
          Local expertise, honest process.
        </h2>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="border-t border-mist pt-5.5">
              <h4 className="mb-2 font-display text-[17px] font-bold">{item.title}</h4>
              <p className="text-[14.5px] text-slate">{item.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
