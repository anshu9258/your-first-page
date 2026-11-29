"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const regions = [
  { key: "india", label: "India", href: "/", timeZone: "Asia/Kolkata" },
  { key: "dubai", label: "Dubai", href: "/dubai", timeZone: "Asia/Dubai" },
] as const;

function IndiaFlag() {
  return (
    <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden>
      <rect width="40" height="13.4" fill="#FF9933" />
      <rect y="13.3" width="40" height="13.4" fill="#FFFFFF" />
      <rect y="26.6" width="40" height="13.4" fill="#138808" />
      <circle cx="20" cy="20" r="4.6" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="0.9" fill="#000080" />
    </svg>
  );
}

function UaeFlag() {
  return (
    <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden>
      <rect width="40" height="13.4" fill="#009739" />
      <rect y="13.3" width="40" height="13.4" fill="#FFFFFF" />
      <rect y="26.6" width="40" height="13.4" fill="#000000" />
      <rect width="11" height="40" fill="#EF3340" />
    </svg>
  );
}

function formatTime(timeZone: string, now: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
}

interface RegionSwitcherProps {
  className?: string;
  onNavigate?: () => void;
}

export function RegionSwitcher({ className = "", onNavigate }: RegionSwitcherProps) {
  const pathname = usePathname();
  const active = pathname.startsWith("/dubai") ? "dubai" : "india";

  // Clock is set after mount so server and client HTML match.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      role="group"
      aria-label="Choose region"
      className={`inline-flex items-center gap-1 rounded-full bg-ink p-1 ${className}`}
    >
      {regions.map((region) => {
        const isActive = region.key === active;
        return (
          <Link
            key={region.key}
            href={region.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors duration-200 ${
              isActive ? "bg-white/15" : "hover:bg-white/10"
            }`}
          >
            <span
              className={`h-7 w-7 shrink-0 overflow-hidden rounded-full border-2 ${
                isActive ? "border-amber" : "border-white/30"
              }`}
            >
              {region.key === "india" ? <IndiaFlag /> : <UaeFlag />}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold text-white">{region.label}</span>
              <span className="mt-0.5 min-h-[11px] text-[11px] tabular-nums text-white/60">
                {now ? formatTime(region.timeZone, now) : ""}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
