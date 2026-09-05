"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-content flex-col items-start justify-center px-8">
      <p className="mb-3.5 text-sm font-semibold text-amber">Something went wrong</p>
      <h1 className="mb-4 font-display text-[30px] font-bold sm:text-[38px]">
        That didn&apos;t load correctly.
      </h1>
      <p className="mb-8 max-w-[46ch] text-slate">
        An unexpected error occurred. You can try again, or head back to the homepage.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-sm bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
        >
          Try again
        </button>
        <Button href="/" variant="ghost">
          Back to home
        </Button>
      </div>
    </main>
  );
}
