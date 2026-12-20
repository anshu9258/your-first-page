"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { site } from "@/data/site";

type Action = { label: string; href: string; external?: boolean };
type Topic = {
  id: string;
  label: string;
  answer: string;
  actions?: Action[];
};

const whatsappHref = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

const topics: Topic[] = [
  {
    id: "services",
    label: "What services do you offer?",
    answer:
      "We offer website development, SEO, Google Ads, social media marketing, Google Business Profile management, content writing, logo design and cinematic video ads.",
    actions: [{ label: "View all services", href: "/services" }],
  },
  {
    id: "website-cost",
    label: "Website development cost",
    answer:
      "Basic business websites typically start around ₹8,000, with larger business and e-commerce sites costing more depending on pages and features. Our price guide has the full breakdown.",
    actions: [
      { label: "Read the price guide", href: "/blog/website-development-cost-in-gorakhpur" },
      { label: "Get an exact quote", href: "/contact" },
    ],
  },
  {
    id: "seo",
    label: "SEO & Google Maps ranking",
    answer:
      "We help local businesses rank on Google search and in the Google Maps top results through on-page SEO and Google Business Profile optimization.",
    actions: [
      { label: "SEO services", href: "/services/seo" },
      { label: "Google Business Profile", href: "/services/google-business-profile" },
    ],
  },
  {
    id: "ads",
    label: "Google Ads & Meta Ads",
    answer:
      "We plan and manage Google Ads and Facebook/Instagram campaigns focused on real calls and enquiries. Not sure which suits you? Our guide compares both.",
    actions: [
      { label: "Google Ads vs Meta Ads", href: "/blog/google-ads-vs-meta-ads-gorakhpur" },
      { label: "Google Ads service", href: "/services/google-ads" },
    ],
  },
  {
    id: "location",
    label: "Where are you located?",
    answer: `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}. You can also call us on ${site.phone} or email ${site.email}.`,
    actions: [
      { label: "Call us", href: `tel:${site.phoneHref}`, external: true },
      { label: "Contact page", href: "/contact" },
    ],
  },
];

type Message =
  | { from: "bot"; text: string; actions?: Action[] }
  | { from: "user"; text: string };

const greeting: Message = {
  from: "bot",
  text: `Hi! I'm the ${site.name} assistant. What would you like to know?`,
};

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [showLead, setShowLead] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, showLead, open]);

  function ask(topic: Topic) {
    setShowLead(false);
    setMessages((m) => [
      ...m,
      { from: "user", text: topic.label },
      { from: "bot", text: topic.answer, actions: topic.actions },
    ]);
  }

  function startLead() {
    setMessages((m) => [
      ...m,
      { from: "user", text: "I'd like someone to contact me" },
      { from: "bot", text: "Sure! Share your name and phone number and we'll continue on WhatsApp." },
    ]);
    setShowLead(true);
  }

  function submitLead(e: React.FormEvent) {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2 || cleanPhone.length < 10) return;
    window.open(
      whatsappHref(
        `Hi, I'm ${name.trim()} (${cleanPhone}). I found you on your website and would like to discuss my project.`
      ),
      "_blank",
      "noopener,noreferrer"
    );
    setMessages((m) => [
      ...m,
      { from: "bot", text: "Thanks! WhatsApp has opened with your details. We'll reply shortly." },
    ]);
    setShowLead(false);
    setName("");
    setPhone("");
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat assistant"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 left-4 z-[95] flex h-[min(540px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-mist bg-white shadow-[0_12px_40px_rgba(0,0,0,0.22)] sm:left-6"
          >
            <div className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber">
                <Bot size={19} />
              </span>
              <div className="flex-1 leading-tight">
                <p className="font-display text-[15px] font-bold">{site.name}</p>
                <p className="text-[12px] text-white/70">Ask us anything</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[14px] leading-relaxed">
              {messages.map((m, i) =>
                m.from === "user" ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-amber px-3.5 py-2 text-white">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div key={i} className="max-w-[90%]">
                    <p className="rounded-2xl rounded-bl-sm bg-amber-soft px-3.5 py-2 text-ink">
                      {m.text}
                    </p>
                    {m.actions && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {m.actions.map((a) =>
                          a.external ? (
                            <a
                              key={a.label}
                              href={a.href}
                              className="rounded-full border border-amber px-3 py-1 text-[12.5px] font-semibold text-amber hover:bg-amber hover:text-white"
                            >
                              {a.label}
                            </a>
                          ) : (
                            <Link
                              key={a.label}
                              href={a.href}
                              onClick={() => setOpen(false)}
                              className="rounded-full border border-amber px-3 py-1 text-[12.5px] font-semibold text-amber hover:bg-amber hover:text-white"
                            >
                              {a.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )
              )}

              {showLead && (
                <form onSubmit={submitLead} className="space-y-2 rounded-xl border border-mist p-3">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-mist px-3 py-2 text-[14px] outline-none focus:border-amber"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    type="tel"
                    autoComplete="tel"
                    required
                    className="w-full rounded-lg border border-mist px-3 py-2 text-[14px] outline-none focus:border-amber"
                  />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2 text-[14px] font-semibold text-white"
                  >
                    <Send size={15} /> Continue on WhatsApp
                  </button>
                </form>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-mist px-3 py-3">
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => ask(t)}
                    className="rounded-full bg-amber-soft px-3 py-1.5 text-[12.5px] font-medium text-ink hover:bg-amber hover:text-white"
                  >
                    {t.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={startLead}
                  className="rounded-full bg-ink px-3 py-1.5 text-[12.5px] font-medium text-white hover:opacity-90"
                >
                  Talk to our team
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
        className="fixed bottom-6 left-4 z-[95] flex h-14 w-14 items-center justify-center rounded-full bg-amber text-white shadow-[0_6px_18px_rgba(0,0,0,0.2)] sm:left-6"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.3, ease: [0.16, 0.8, 0.24, 1] }}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </>
  );
}
