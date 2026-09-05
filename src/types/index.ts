import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  benefits: string[];
  seoTitle: string;
  seoDescription: string;
  faq: FaqItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  source?: string;
}
