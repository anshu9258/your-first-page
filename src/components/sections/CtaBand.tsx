import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-content px-8 py-16">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-md bg-amber-soft px-8 py-14 sm:px-14">
          <h2 className="max-w-[520px] font-display text-[26px] font-bold sm:text-[36px]">
            Ready to put your business on the map?
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Get a Free Consultation</Button>
            <Button href={`https://wa.me/${site.whatsappNumber}`} variant="ghost">
              Talk on WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
