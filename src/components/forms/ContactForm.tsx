"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { contactFormSchema } from "@/lib/validations";

type Status = "idle" | "loading" | "success" | "error";

interface ContactFormProps {
  /** Which page the form is embedded on, sent to the API for lead context. */
  source?: string;
}

export function ContactForm({ source = "unknown" }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = e.currentTarget;

  setFieldErrors({});
  setErrorMessage("");

  const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""), // honeypot
      source,
    };

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string") errors[key] = issue.message;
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
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Honeypot field — hidden from real users via CSS, left empty by them */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="name" name="name" label="Name" type="text" error={fieldErrors.name} />
      <Field id="email" name="email" label="Email" type="email" error={fieldErrors.email} />
      <Field id="phone" name="phone" label="Contact No." type="tel" error={fieldErrors.phone} />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-[13.5px] text-slate">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="min-h-[110px] resize-y rounded-sm border-[1.5px] border-mist bg-white px-3.5 py-3 text-[15px] text-ink transition-colors duration-200 focus:border-amber focus:outline-none"
          aria-invalid={Boolean(fieldErrors.message)}
        />
        {fieldErrors.message && <p className="text-[13px] text-[#C2483A]">{fieldErrors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="self-start rounded-sm bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 ease-smooth hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "loading" ? "Sending…" : "Submit"}
      </button>

      <div role="status" aria-live="polite" className="min-h-[20px] text-sm">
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
