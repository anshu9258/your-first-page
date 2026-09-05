"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { EASE, staggerContainer, wordReveal } from "@/components/animations/variants";

const headlineLines = [["Your business,"], ["found on the"], ["first page."]];

const tags = ["Web Development", "SEO", "Google Ads", "Social Media", "Google Business Profile", "Cinematic Video Ads"];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-content items-center gap-12 px-8 pb-24 pt-40 md:pt-42 lg:grid-cols-[1.1fr_0.9fr] lg:pt-44">
      <div>
        <motion.p
          className="mb-5 text-sm font-medium text-slate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Website development &amp; digital growth
        </motion.p>

        <motion.h1
          className="mb-6 font-display text-[38px] font-bold leading-[1.05] sm:text-[52px] lg:text-[64px]"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {headlineLines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span variants={wordReveal} className="inline-block">
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mb-9 max-w-[44ch] text-lg text-slate"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
        >
          We build fast SEO ready websites and run the marketing that gets Gorakhpur businesses
          discovered called and chosen over 10 years doing it locally.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-3.5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.65 }}
        >
          <Button href="/contact" showArrow>
            Get a Free Consultation
          </Button>
          <Button href="/services" variant="ghost">
            See our services
          </Button>
        </motion.div>

        <motion.div
          className="mt-11 flex flex-wrap gap-2.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
        >
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-mist px-3 py-1.5 text-xs text-slate">
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      <RankVisual />
    </section>
  );
}

function RankVisual() {
  return (
    <div className="relative aspect-square overflow-hidden rounded-md bg-ink p-7" aria-hidden>
      <span className="absolute right-6 top-6 rounded-full bg-amber px-3 py-1.5 font-display text-[13px] font-extrabold text-ink">
        #1 on Google
      </span>
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <g stroke="rgba(255,255,255,.08)" strokeWidth={1}>
          <line x1="20" y1="60" x2="280" y2="60" />
          <line x1="20" y1="120" x2="280" y2="120" />
          <line x1="20" y1="180" x2="280" y2="180" />
          <line x1="20" y1="240" x2="280" y2="240" />
        </g>
        <motion.path
          d="M20 240 C 70 230, 90 190, 130 170 S 200 100, 230 60 S 260 40 280 30"
          stroke="#D99A3D"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: EASE, delay: 0.6 }}
        />
        <motion.circle
          cx={280}
          cy={30}
          r={6}
          fill="#D99A3D"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.4 }}
        />
      </svg>
    </div>
  );
}
