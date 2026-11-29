"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EASE } from "@/components/animations/variants";
import { googleReviewsUrl, reviews } from "@/data/reviews";

const SLIDE_MS = 6000;
const avatarColors = ["#C2185B", "#0097A7", "#5E35B1", "#EF6C00", "#2E7D32", "#1565C0"];

function GoogleMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={20}
          aria-hidden
          className={i < rating ? "fill-[#FBBC04] text-[#FBBC04]" : "text-white/20"}
        />
      ))}
    </div>
  );
}

function Avatar({ name, index, size = 48 }: { name: string; index: number; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        backgroundColor: avatarColors[index % avatarColors.length],
      }}
      aria-hidden
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  const count = reviews.length;

  // Visitors who prefer reduced motion get a manual slider only.
  useEffect(() => {
    setAutoplay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  const jump = useCallback(
    (target: number) => {
      setDirection(target >= index ? 1 : -1);
      setIndex(target);
    },
    [index],
  );

  const review = reviews[index];
  if (!review) return null;

  const long = review.text.length > 170;
  const upcoming = [1, 2, 3, 4]
    .map((n) => (index + n) % count)
    .filter((i) => i !== index)
    .flatMap((i) => {
      const r = reviews[i];
      return r ? [{ i, review: r }] : [];
    });

  return (
    <section className="bg-ink py-24 text-white" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-content px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="mb-3.5 flex items-center gap-2 text-sm font-semibold text-amber">
              <GoogleMark size={18} /> Real Google reviews
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[28px] font-bold sm:text-[36px] lg:text-[42px]"
            >
              What our customers say.
            </h2>
          </div>
          {googleReviewsUrl && (
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-white underline-offset-4 hover:text-amber hover:underline"
            >
              View all Google reviews <ChevronRight size={16} aria-hidden />
            </a>
          )}
        </Reveal>

        <div
          className="grid gap-10 lg:grid-cols-[1.6fr_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Featured review */}
          <div>
            <div
              className="relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-md border border-white/10 bg-white/[0.04] p-8 sm:min-h-[300px] sm:p-12"
              aria-live={paused ? "polite" : "off"}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-6 right-6 select-none font-display text-[180px] font-extrabold leading-none text-white/[0.05]"
              >
                &rdquo;
              </span>

              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex flex-1 flex-col justify-between gap-8"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <Stars rating={review.rating} />
                      <GoogleMark size={24} />
                    </div>
                    <blockquote
                      className={`font-display font-semibold leading-snug ${
                        long ? "text-[19px] sm:text-[22px]" : "text-[22px] sm:text-[28px]"
                      }`}
                    >
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-4">
                    <Avatar name={review.name} index={index} />
                    <div className="leading-tight">
                      <p className="text-[17px] font-bold">{review.name}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-white/60">
                        <span>Google review</span>
                        {review.localGuide && (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11.5px] font-medium text-white/80">
                            Local Guide
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls + progress */}
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  key={`${index}-${autoplay}`}
                  className="h-full origin-left rounded-full bg-amber"
                  style={
                    autoplay
                      ? {
                          animation: `review-progress ${SLIDE_MS}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }
                      : { transform: "scaleX(1)" }
                  }
                  onAnimationEnd={() => go(1)}
                />
              </div>

              <span className="w-[68px] shrink-0 text-center text-[13px] tabular-nums text-white/60">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Up next: reviewer names, click to jump */}
          <div className="hidden lg:block">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-white/50">
              Up next
            </p>
            <ul className="flex flex-col gap-3">
              {upcoming.map(({ i, review: next }) => (
                <li key={`${next.name}-${i}`}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    className="flex w-full items-center gap-3 rounded-md border border-white/10 p-4 text-left transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    <Avatar name={next.name} index={i} size={40} />
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] font-semibold">
                        {next.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] text-white/55">
                        {next.text}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
