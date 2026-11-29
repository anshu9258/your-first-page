"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { dubaiOffice, dubaiServices } from "@/data/dubai";
import { contactFormSchema } from "@/lib/validations";

type Status = "idle" | "loading" | "success" | "error";

export function DubaiLeadSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function toggle(title: string) {
    setSelected((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
    setFieldErrors((prev) => ({ ...prev, services: "" }));
  }

  const whatsappText = selected.length
    ? `Hi, I'm interested in these services in Dubai: ${selected.join(", ")}. Can we talk?`
    : "Hi, I'd like to know more about your services in Dubai.";
  const whatsappHref = `https://wa.me/${dubaiOffice.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setFieldErrors({});
    setErrorMessage("");

    const data = new FormData(form);
    const note = String(data.get("note") ?? "").trim();

    if (selected.length === 0) {
      setFieldErrors({ services: "Please choose at least one service." });
      return;
    }

    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      // Strip spaces/dashes so UAE numbers like "+971 50 123 4567" pass validation.
      phone: String(data.get("phone") ?? "").replace(/[\s()-]/g, ""),
      message: `Dubai enquiry. Services wanted: ${selected.join(", ")}.${note ? ` Note: ${note}` : ""}`,
      company: String(data.get("company") ?? ""), // honeypot
      source: "dubai",
    };

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      setSelected([]);
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section className="bg-ink py-20 text-white">
      <div className="mx-auto grid max-w-content gap-12 px-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="mb-3.5 text-sm font-semibold text-amber">Start in Dubai</p>
          <h2 className="max-w-[16ch] font-display text-[30px] font-bold leading-[1.1] sm:text-[40px]">
            Tell us what you need. We&apos;ll come back with a plan.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] text-white/70">
            Pick the services you&apos;re interested in, share your details and we&apos;ll get
            back to you shortly with a free consultation.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
          >
            <MessageCircle size={18} aria-hidden />
            {selected.length ? "Send my selection on WhatsApp" : "Chat on WhatsApp"}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-md bg-paper p-6 text-ink sm:p-8"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="dubai-company">Company</label>
              <input id="dubai-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <fieldset>
              <legend className="mb-3 text-[13.5px] font-medium text-slate">
                What are you interested in?
              </legend>
              <div className="flex flex-wrap gap-2">
                {dubaiServices.map((service) => {
                  const on = selected.includes(service.title);
                  return (
                    <button
                      key={service.title}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(service.title)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                        on
                          ? "border-ink bg-ink text-white"
                          : "border-mist bg-white text-ink hover:border-ink"
                      }`}
                    >
                      {on && <Check size={14} aria-hidden />}
                      {service.title}
                    </button>
                  );
                })}
              </div>
              {fieldErrors.services && (
                <p className="mt-2 text-[13px] text-[#C2483A]">{fieldErrors.services}</p>
              )}
            </fieldset>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="dubai-name" name="name" label="Name" type="text" error={fieldErrors.name} />
              <Field
                id="dubai-phone"
                name="phone"
                label="Phone / WhatsApp"
                type="tel"
                error={fieldErrors.phone}
              />
            </div>
            <div className="mt-4">
              <Field
                id="dubai-email"
                name="email"
                label="Email"
                type="email"
                error={fieldErrors.email}
              />
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              <label htmlFor="dubai-note" className="text-[13.5px] text-slate">
                Anything else we should know? (optional)
              </label>
              <textarea
                id="dubai-note"
                name="note"
                rows={3}
                className="resize-y rounded-sm border-[1.5px] border-mist bg-white px-3.5 py-3 text-[15px] text-ink transition-colors duration-200 focus:border-amber focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 rounded-sm bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 ease-smooth hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === "loading" ? "Sending…" : "Get my free consultation"}
            </button>

            <div role="status" aria-live="polite" className="mt-3 min-h-[20px] text-sm">
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.p
                    key="success"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[#2E7D4F]"
                  >
                    Thanks — we&apos;ll get back to you shortly.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[#C2483A]"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  name,
  label,
  type,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13.5px] text-slate">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        className="rounded-sm border-[1.5px] border-mist bg-white px-3.5 py-3 text-[15px] text-ink transition-colors duration-200 focus:border-amber focus:outline-none"
        aria-invalid={Boolean(error)}
      />
      {error && <p className="text-[13px] text-[#C2483A]">{error}</p>}
    </div>
  );
}
