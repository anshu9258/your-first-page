"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useScrolled } from "@/hooks/useScrolled";
import { navLinks } from "@/data/site";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { Button } from "@/components/ui/Button";
import { RegionSwitcher } from "@/components/layout/RegionSwitcher";

export function Header() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[200] transition-all duration-400 ease-smooth ${
          scrolled
            ? "bg-paper/90 py-3.5 shadow-[0_1px_0_theme(colors.mist)] backdrop-blur-md"
            : "bg-paper py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-content items-center justify-between px-5 sm:px-6 md:px-8">

          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="Your First Page"
              width={80}
              height={80}
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              priority
            />

            <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
              Your First Page
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative py-1 text-sm font-medium text-ink-soft after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-0 after:bg-amber after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 sm:gap-7">

            {/* REGION SWITCHER */}
            <RegionSwitcher className="scale-90 sm:scale-100" />

            {/* DESKTOP CTA */}
            <Button
              href="/contact"
              className="hidden md:inline-flex"
            >
              Get a Free Consultation
            </Button>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="relative z-[200] flex h-11 w-11 items-center justify-center rounded-md p-2 md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative flex h-6 w-6 flex-col items-center justify-center">

                {/* TOP LINE */}
                <span
                  className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ${
                    menuOpen
                      ? "rotate-45"
                      : "-translate-y-2"
                  }`}
                />

                {/* MIDDLE LINE */}
                <span
                  className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ${
                    menuOpen
                      ? "opacity-0"
                      : "opacity-100"
                  }`}
                />

                {/* BOTTOM LINE */}
                <span
                  className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ${
                    menuOpen
                      ? "-rotate-45"
                      : "translate-y-2"
                  }`}
                />

              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE MENU */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}