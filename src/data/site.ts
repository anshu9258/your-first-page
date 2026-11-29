export const site = {
  name: "Your First Page",
  tagline: "Website development & SEO in Gorakhpur",
  description:
    "Your First Page builds fast, SEO-ready websites and runs the marketing that gets Gorakhpur businesses found on Google.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yourfirstpage.in",
  email: "info@yourfirstpage.in",
  phone: "+91 9935582504",
  phoneHref: "+919935582504",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919935582504",
  address: {
    line1: "Asuran Chowk, Geeta Vatika Road",
    line2: "In front of Rapti Complex",
    city: "Gorakhpur",
    state: "Uttar Pradesh",
    postalCode: "273006",
    country: "India",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61564901430515",
    instagram: "https://www.instagram.com/yourfirstpage2024/",
    youtube: "https://www.youtube.com/@yourfirstpage",
    twitter: "https://x.com/yourfirstpage69",
  },
  // Real, verifiable facts only — no invented statistics.
  facts: {
    experience: "10+ years",
    location: "Gorakhpur, Uttar Pradesh",
    focus: "Web development, SEO, digital marketing",
  },
} as const;

export const navLinks = [
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
