"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { navLinks, site } from "@/data/site";
import { EASE, menuLinkReveal } from "@/components/animations/variants";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  // Close the menu when the user presses Escape.
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // Prevent the page behind the menu from scrolling.
  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] bg-ink md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={(event) => {
            // Clicking the empty background closes the menu.
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          {/* Menu content */}
          <motion.div
  className="flex min-h-full flex-col items-center justify-center px-6 pb-10 pt-28 text-center sm:px-10"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <ul className="w-full space-y-2">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.div
                    custom={i}
                    variants={menuLinkReveal}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block py-3 font-display text-4xl font-bold text-white transition-colors duration-200 hover:text-amber sm:text-5xl"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            {/* Contact information */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35,
                duration: 0.3,
                ease: EASE,
              }}
              className="mt-10 w-full max-w-sm border-t border-white/10 pt-6 text-center"
            >
              <p className="text-sm leading-6 text-amber-soft">
                {site.phone}
              </p>

              <p className="text-sm leading-6 text-amber-soft">
                {site.email}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}