// Blog posts. To add a new post, append an object to `posts` below.
//
// Inline formatting inside any text string:
//   **bold**            -> bold text
//   [label](/path)      -> link (internal paths start with "/")

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "faq"; q: string; a: string };

export interface BlogPost {
  slug: string;
  /** Page <title> (SEO). */
  metaTitle: string;
  /** Meta description (SEO) and the summary shown on the blog list. */
  metaDescription: string;
  /** Visible article heading. */
  title: string;
  /** ISO date, YYYY-MM-DD. */
  publishedAt: string;
  blocks: Block[];
}

export const posts: BlogPost[] = [
  {
    slug: "website-development-cost-in-gorakhpur",
    metaTitle: "Website Development Cost in Gorakhpur (2026 Price Guide) | Your First Page",
    metaDescription:
      "Planning to build a business website? Check the complete website development cost in Gorakhpur for 2026, including basic, business and e-commerce packages by Your First Page.",
    title: "Website Development Cost in Gorakhpur (2026 Complete Price Guide)",
    publishedAt: "2026-11-29",
    blocks: [
      {
        type: "p",
        text: 'If you own a business, clinic, school, showroom, hospital or startup in Gorakhpur, having a fast and professional website is no longer optional it is your digital storefront. However, the very first question most business owners ask is: **"How much does website development cost in Gorakhpur?"**',
      },
      {
        type: "p",
        text: "Because website quotes can range anywhere from a few thousand rupees to over a lakh, understanding what you are paying for helps you make a smart investment without overpaying or getting stuck with a slow, outdated site.",
      },
      {
        type: "p",
        text: "In this 2026 price guide, we break down realistic website development costs in Gorakhpur, what features are included in each tier, and how to choose the right package for your business goals.",
      },

      { type: "h2", text: "Average Website Development Cost in Gorakhpur (2026 Overview)" },
      {
        type: "p",
        text: "The cost of building a website depends on the number of pages, custom design requirements, technology stack and SEO readiness. Here is a transparent breakdown of typical pricing in Gorakhpur:",
      },
      {
        type: "table",
        head: ["Website Type", "Best For", "Estimated Price Range (INR)", "Delivery Timeline"],
        rows: [
          [
            "Basic Starter Website (1–5 Pages)",
            "Local shops, freelancers, consultants, small clinics",
            "₹8,000 – ₹15,000",
            "5 – 7 Days",
          ],
          [
            "Dynamic Business Website (6–15 Pages)",
            "Growing companies, hospitals, schools, real estate, hotels",
            "₹15,000 – ₹35,000",
            "10 – 15 Days",
          ],
          [
            "Custom / High-Speed Web App",
            "Brands needing custom UI, fast Next.js/React performance & advanced SEO",
            "₹30,000 – ₹60,000+",
            "15 – 25 Days",
          ],
          [
            "E-Commerce Online Store",
            "Retail stores, wholesalers & brands selling products online",
            "₹25,000 – ₹75,000+",
            "15 – 30 Days",
          ],
        ],
      },

      { type: "h2", text: "What Factors Affect Website Pricing?" },
      {
        type: "p",
        text: "When comparing quotes from a [website development company in Gorakhpur](/services/website-development), make sure you check these five key cost factors:",
      },
      {
        type: "ol",
        items: [
          "**Design Quality (Template vs. Custom UI):** Pre made templates cost less, while a custom, mobile first layout tailored to your brand colors and customer journey takes more design effort and converts significantly better.",
          "**Speed & Technology Stack:** A slow website loses customers within seconds. Modern frameworks and clean, lightweight code cost slightly more than bloated builders, but they load faster and rank higher on Google.",
          "**On-Page SEO Setup:** A good looking website is useless if nobody finds it on Google. Make sure your package includes proper Meta Titles, Meta Descriptions, heading structure, schema markup, and Google Search Console setup.",
          "**Domain, Hosting & SSL Security:** Domain registration (.in or .com) and reliable cloud hosting typically cost around ₹3,000 – ₹6,000 per year depending on server speed and storage.",
          "**Lead Capture & WhatsApp Integration:** For local businesses in Gorakhpur, direct click to call buttons, sticky WhatsApp chat, and fast inquiry forms are essential to turn visitors into daily phone calls.",
        ],
      },

      { type: "h2", text: "Hidden Costs You Should Watch Out For" },
      {
        type: "p",
        text: "Before finalizing any web developer or agency, ask these three questions upfront:",
      },
      {
        type: "ul",
        items: [
          "**Are annual renewal charges clear?** Confirm exact domain and hosting renewal costs for Year 2 so there are no surprises later.",
          "**Do you get full ownership?** Always ensure your domain name and website files are registered in your own business name.",
          "**Is post-launch support included?** Check if minor text/image updates and basic technical support are covered after launch.",
        ],
      },

      { type: "h2", text: "Why Choose Your First Page for Website Development in Gorakhpur?" },
      {
        type: "p",
        text: "At **Your First Page**, we build fast, mobile friendly and SEO ready websites engineered to rank on Google and generate real business leads not just sit online like a digital brochure.",
      },
      {
        type: "ul",
        items: [
          "**100% Custom & Responsive Design:** Looks sharp on mobile, tablet and desktop.",
          "**Built In Technical SEO:** Clean code, fast loading speed and Google friendly structure from Day 1.",
          "**Local Support in Gorakhpur:** Direct communication, transparent pricing and reliable after-launch assistance.",
          "**Complete Growth Ecosystem:** Along with web design, we also help you rank locally with our [SEO services in Gorakhpur](/services/seo) and [Google Business Profile management](/services/google-business-profile).",
        ],
      },

      { type: "h2", text: "Frequently Asked Questions (FAQs)" },
      {
        type: "faq",
        q: "How long does it take to build a business website in Gorakhpur?",
        a: "A standard 5 to 10 page business website usually takes **7 to 14 working days**, depending on how quickly content, photos and feedback are finalized.",
      },
      {
        type: "faq",
        q: "Will my website appear on Google after launch?",
        a: "Yes, when built with proper technical SEO and submitted to Google Search Console, your website gets indexed on Google. To rank in the Top 3 results for competitive local keywords, ongoing [Local SEO services](/services/seo) are recommended.",
      },
      {
        type: "faq",
        q: "Can I update my website content later on my own?",
        a: "Yes! We can build your website with an easy to use admin dashboard so you or your team can update text, photos and blog posts anytime without coding knowledge.",
      },

      { type: "h2", text: "Ready to Build Your Business Website?" },
      {
        type: "p",
        text: "Get a transparent, no obligation quote tailored to your exact business requirements. **Contact Your First Page today for a FREE Website & SEO Consultation:**",
      },
      {
        type: "ul",
        items: [
          "**Website:** [https://yourfirstpage.in/](https://yourfirstpage.in/)",
          "**Location:** Gorakhpur, Uttar Pradesh",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Strip the inline markup so text can be used in structured data. */
export function plainText(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
