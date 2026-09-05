import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-content flex-col items-start justify-center px-8">
      <p className="mb-3.5 text-sm font-semibold text-amber">404</p>
      <h1 className="mb-4 font-display text-[34px] font-bold sm:text-[44px]">
        This page isn&apos;t on the map.
      </h1>
      <p className="mb-8 max-w-[46ch] text-slate">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Try heading back
        home, or explore what we do.
      </p>
      <div className="flex gap-3">
        <Button href="/">Back to home</Button>
        <Link href="/services" className="self-center text-sm font-semibold text-ink underline">
          View services
        </Link>
      </div>
    </main>
  );
}
