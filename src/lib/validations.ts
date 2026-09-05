import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number.")
    .max(15, "Please enter a valid phone number.")
    .regex(/^[0-9+\s()-]+$/, "Please enter a valid phone number."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message is too long."),
  // Simple honeypot field — real users never fill this in. Bots often do.
  company: z.string().max(0, "Spam detected.").optional(),
  source: z.string().optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
