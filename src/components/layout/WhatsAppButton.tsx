"use client";

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function WhatsAppButton() {
  const message = encodeURIComponent("Hi, I'd like to know more about your services");
  const href = `https://wa.me/${site.whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(0,0,0,0.2)]"
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.3, ease: [0.16, 0.8, 0.24, 1] }}
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </motion.a>
  );
}
