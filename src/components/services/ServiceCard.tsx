import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative bg-paper p-8 transition-colors duration-300 hover:bg-white"
    >
      <span className="mb-5 block text-[12.5px] font-medium text-slate">{num}</span>
      <Icon size={22} className="mb-4 text-amber" strokeWidth={1.75} aria-hidden />
      <h3 className="mb-2.5 font-display text-[19px] font-bold">{service.title}</h3>
      <p className="text-[14.5px] leading-relaxed text-slate">{service.shortDescription}</p>
      <span className="mt-5 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-mist transition-all duration-300 group-hover:translate-x-1 group-hover:border-ink group-hover:bg-ink">
        <ArrowRight size={14} className="text-ink transition-colors duration-300 group-hover:text-white" />
      </span>
    </Link>
  );
}
