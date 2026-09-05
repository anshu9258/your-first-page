import { Reveal } from "@/components/animations/Reveal";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section id="process" className="bg-ink text-white">
      <div className="mx-auto max-w-content px-8 py-24">
        <Reveal className="mb-14 max-w-[640px]">
          <p className="mb-3.5 text-sm font-semibold text-amber">How we work</p>
          <h2 className="mb-4 font-display text-[28px] font-bold sm:text-[36px] lg:text-[42px]">
            From first call to first page.
          </h2>
          <p className="max-w-[52ch] text-[16.5px] text-[#B7BECC]">
            A straightforward process, built so you always know what&apos;s happening with your
            project and why.
          </p>
        </Reveal>

        <Reveal>
          <div className="border-t border-white/10">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-2 border-b border-white/10 py-6.5 sm:grid-cols-[80px_1fr_1.4fr] sm:items-baseline sm:gap-7"
              >
                <span className="font-display text-[15px] font-bold text-amber">{step.number}</span>
                <h4 className="font-display text-[19px] font-bold">{step.title}</h4>
                <p className="max-w-[50ch] text-[14.5px] text-[#B7BECC]">{step.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
