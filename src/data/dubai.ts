import { site } from "@/data/site";
import { services } from "@/data/services";

// Dubai uses the same phone, WhatsApp and email as the India office.
export const dubaiOffice = {
  city: "Dubai",
  country: "United Arab Emirates",
  phone: site.phone,
  phoneHref: site.phoneHref,
  whatsappNumber: site.whatsappNumber,
  email: site.email,
};

// Dubai-specific wording for each of the 9 services. Titles and icons come from
// services.ts (matched by slug), so the service list stays in sync with India.
const dubaiDescriptions: Record<string, string> = {
  "website-development":
    "Fast, mobile-friendly websites for Dubai businesses — from a simple company site to a full online store.",
  "seo":
    "On-page, off-page and technical SEO to help your business show up when customers in Dubai and the UAE search on Google.",
  "social-media-marketing":
    "Facebook and Instagram campaigns that build visibility and real engagement with your Dubai audience.",
  "google-ads":
    "Conversion-focused Google campaigns with clear targeting and ongoing optimisation for the UAE market.",
  "google-business-profile":
    "Setup, verification and optimisation so people searching near you in Dubai find your business first.",
  "content-writing":
    "SEO-optimised blogs and website copy that reads well, ranks well and speaks to your Dubai customers.",
  "logo-design":
    "A professional visual identity that stays consistent across your website, social media and print in Dubai.",
  "digital-marketing":
    "One joined-up plan across SEO, ads and social, built around how Dubai customers find and choose businesses.",
  "cinematic-video-ads":
    "High-impact cinematic video ads that capture attention and make your Dubai brand stand out.",
};

export const dubaiServices = services.map((service) => ({
  title: service.title,
  description: dubaiDescriptions[service.slug] ?? service.shortDescription,
  icon: service.icon,
}));
