import {
  Code2,
  Search,
  Share2,
  Megaphone,
  MapPin,
  PenTool,
  Palette,
  TrendingUp,
  Clapperboard,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development & Design",
    shortDescription:
      "Custom, responsive, SEO-friendly websites — from single-page sites to full e-commerce.",
    description:
      "We build websites that are fast, mobile-friendly, and structured for search from day one. Whether you need a simple business site, a corporate presence, or a full online store, we design and develop it around how your customers actually search for and use it — not just how it looks in a mockup.",
    icon: Code2,
    features: [
      "Custom responsive design",
      "E-commerce development",
      "Corporate & business websites",
      "Website redesigns",
      "Custom web applications",
      "SEO-ready site structure",
    ],
    benefits: [
      "Fast loading times that keep visitors on the page",
      "Mobile-first layouts that work on any device",
      "Clean code that's easy to maintain and extend",
      "Built with search visibility in mind from the start",
    ],
    seoTitle: "Website Development in Gorakhpur | Your First Page",
    seoDescription:
      "Custom, responsive, SEO-ready website development in Gorakhpur. From business sites to e-commerce, built to load fast and convert.",
    faq: [
      {
        question: "How long does a website take to build?",
        answer:
          "It depends on scope — a straightforward business website typically takes a few weeks from content-ready to launch; e-commerce and custom applications take longer. We'll give you a realistic timeline after understanding your requirements.",
      },
      {
        question: "Will my website work well on mobile?",
        answer:
          "Yes. Every site we build is designed mobile-first and tested across common screen sizes before launch.",
      },
      {
        question: "Do you also handle ongoing maintenance?",
        answer:
          "Yes, we offer ongoing support and maintenance after launch so your site stays secure, fast, and up to date.",
      },
    ],
  },
  {
    id: "seo",
    slug: "seo",
    title: "Search Engine Optimization",
    shortDescription:
      "On-page, off-page, and technical SEO to move you up the results that matter.",
    description:
      "SEO is how customers find you before they find your competitors. We work across on-page, off-page, and technical SEO — keyword research, content strategy, site structure, and Google Business Profile — with a data-driven approach rather than guesswork.",
    icon: Search,
    features: [
      "On-page SEO",
      "Off-page SEO & link building",
      "Local SEO",
      "Technical SEO audits",
      "Keyword research",
      "Competitor analysis",
    ],
    benefits: [
      "Higher rankings for the searches that matter to your business",
      "More organic (non-paid) traffic over time",
      "A technical foundation search engines can actually crawl and understand",
      "Clear reporting on what's changing and why",
    ],
    seoTitle: "SEO Services in Gorakhpur | Your First Page",
    seoDescription:
      "On-page, off-page, local and technical SEO services in Gorakhpur. A strategic, data-driven approach to ranking higher on Google.",
    faq: [
      {
        question: "How long until I see SEO results?",
        answer:
          "SEO is a longer-term investment — most businesses start seeing meaningful movement within a few months, with compounding results over time. We'll be upfront about realistic timelines for your industry and competition.",
      },
      {
        question: "Do you guarantee a #1 ranking?",
        answer:
          "No one can honestly guarantee a specific ranking position — search algorithms change constantly. What we do guarantee is a transparent, consistent strategy focused on sustainable growth.",
      },
    ],
  },
  {
    id: "social-media-marketing",
    slug: "social-media-marketing",
    title: "Social Media Marketing & Ads",
    shortDescription:
      "Facebook and Instagram campaigns built for visibility and real engagement.",
    description:
      "We plan and run social media campaigns across Facebook, Instagram, and LinkedIn — from content creation to audience targeting and campaign management — focused on engagement that actually turns into leads.",
    icon: Share2,
    features: [
      "Facebook Ads",
      "Instagram marketing",
      "LinkedIn marketing",
      "Content creation",
      "Audience targeting",
      "Campaign management & A/B testing",
    ],
    benefits: [
      "Consistent brand presence across platforms",
      "Ad spend directed at audiences likely to convert",
      "Ongoing testing to improve performance over time",
      "Clear reporting on reach and engagement",
    ],
    seoTitle: "Social Media Ads in Gorakhpur | Your First Page",
    seoDescription:
      "Facebook and Instagram advertising and social media management in Gorakhpur, built around engagement and lead generation.",
    faq: [
      {
        question: "Which platforms do you recommend?",
        answer:
          "It depends on your audience and industry — we'll recommend a starting mix based on where your customers actually spend time, rather than running every platform by default.",
      },
      {
        question: "What's a reasonable starting budget for ads?",
        answer:
          "Campaigns can start from modest daily budgets and scale once we see what's converting. We'll walk you through options during your consultation.",
      },
    ],
  },
  {
    id: "google-ads",
    slug: "google-ads",
    title: "Google Ads & PPC",
    shortDescription:
      "Conversion-focused campaigns with clear targeting and ongoing optimisation.",
    description:
      "We set up and manage Google Ads campaigns focused on qualified leads, not just clicks — covering search campaigns, remarketing, and ongoing optimisation as performance data comes in.",
    icon: Megaphone,
    features: [
      "Campaign setup & structure",
      "Keyword & bid strategy",
      "Remarketing campaigns",
      "Conversion tracking",
      "Ongoing optimisation",
      "Monthly performance reporting",
    ],
    benefits: [
      "Traffic from people actively searching for what you offer",
      "Budget directed toward keywords that convert",
      "Full visibility into what your ad spend is producing",
    ],
    seoTitle: "Google Ads & PPC Management in Gorakhpur | Your First Page",
    seoDescription:
      "Google Ads and PPC campaign management in Gorakhpur — built for qualified leads, with transparent reporting.",
    faq: [
      {
        question: "How is Google Ads different from SEO?",
        answer:
          "Google Ads gets you paid placement immediately; SEO builds organic visibility over time. Most businesses benefit from a mix of both, weighted differently depending on goals and timeline.",
      },
    ],
  },
  {
    id: "google-business-profile",
    slug: "google-business-profile",
    title: "Google Business Profile",
    shortDescription:
      "Setup, verification, and optimisation so local search finds you first.",
    description:
      "Your Google Business Profile is often the first thing a local customer sees. We handle setup, verification, category selection, photos, posts, and review strategy so it works as hard as your website does.",
    icon: MapPin,
    features: [
      "Profile setup & verification",
      "Category & attribute optimisation",
      "Photo and post management",
      "Review strategy",
      "Local search visibility",
    ],
    benefits: [
      "Better visibility in local ('near me') search results",
      "A stronger first impression for local customers",
      "A profile that stays active and current",
    ],
    seoTitle: "Google Business Profile / GMB Services in Gorakhpur | Your First Page",
    seoDescription:
      "Google Business Profile setup and optimisation in Gorakhpur — built for local search visibility and stronger first impressions.",
    faq: [
      {
        question: "I already have a Google Business Profile — can you still help?",
        answer:
          "Yes — most of our GBP work is optimising existing profiles: fixing categories, improving photos and posts, and building a review strategy.",
      },
    ],
  },
  {
    id: "content-writing",
    slug: "content-writing",
    title: "Content Writing",
    shortDescription: "SEO-optimised blogs and website copy that reads well and ranks well.",
    description:
      "We write website copy, blog content, and marketing content built around clarity and search intent — content that reads naturally for people while giving search engines what they need to understand and rank it.",
    icon: PenTool,
    features: [
      "Website copywriting",
      "Blog content",
      "SEO-optimised content",
      "Marketing content",
    ],
    benefits: [
      "Content built around what your customers are actually searching for",
      "Copy that reflects your brand voice, not generic filler",
      "A stronger case for search engines to trust and rank your site",
    ],
    seoTitle: "SEO Content Writing in Gorakhpur | Your First Page",
    seoDescription:
      "SEO-optimised website and blog content writing in Gorakhpur, built around clarity and real search intent.",
    faq: [],
  },
  {
    id: "logo-design",
    slug: "logo-design",
    title: "Logo & Brand Design",
    shortDescription: "A visual identity that looks professional and stays consistent everywhere.",
    description:
      "We design logos and brand identities that hold up across your website, social media, signage, and print — professional, distinctive, and built to represent your business consistently everywhere it appears.",
    icon: Palette,
    features: ["Custom logo design", "Brand identity guidelines", "Multi-format delivery"],
    benefits: [
      "A consistent, professional look across every touchpoint",
      "A logo built to work at any size, from favicon to signage",
    ],
    seoTitle: "Logo Design in Gorakhpur | Your First Page",
    seoDescription:
      "Custom logo and brand identity design in Gorakhpur — professional, distinctive, and consistent across every platform.",
    faq: [],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing Strategy",
    shortDescription: "A joined-up plan across SEO, ads, and social — not disconnected tactics.",
    description:
      "We build a single strategy that ties your website, SEO, paid ads, and social media together, so every channel supports the others instead of working in isolation.",
    icon: TrendingUp,
    features: [
      "Cross-channel strategy",
      "SEO, ads & social alignment",
      "Lead generation focus",
      "Ongoing reporting & iteration",
    ],
    benefits: [
      "One coherent plan instead of disconnected tactics",
      "Clearer visibility into what's actually driving leads",
    ],
    seoTitle: "Digital Marketing Agency in Gorakhpur | Your First Page",
    seoDescription:
      "Full-service digital marketing in Gorakhpur — SEO, social media, and paid ads working from one coherent strategy.",
    faq: [],
  },
    {
    id: "cinematic-video-ads",
    slug: "cinematic-video-ads",
    title: "Cinematic Video Ads",
    shortDescription:
      "High-impact cinematic video ads designed to capture attention and make your brand stand out.",
    description:
      "We create cinematic video ads that combine strong visuals, storytelling, and strategic messaging to make your brand memorable. From social media campaigns to product promotions, we create videos designed to capture attention and communicate your value in seconds.",
    icon: Clapperboard,
    features: [
      "Cinematic brand videos",
      "Product & service advertisements",
      "Social media video ads",
      "Reels & short-form commercials",
      "Promotional videos",
      "Creative concepts & storytelling",
    ],
    benefits: [
      "Stronger visual impact that captures attention",
      "Professional video creatives for your brand",
      "Content designed for social media and digital campaigns",
      "Storytelling that communicates your message quickly",
    ],
    seoTitle: "Cinematic Video Ads in Gorakhpur | Your First Page",
    seoDescription:
      "Cinematic video ads and promotional video production in Gorakhpur for brands, products, social media, and digital advertising.",
    faq: [
      {
        question: "What type of video ads do you create?",
        answer:
          "We create cinematic brand videos, product and service advertisements, social media ads, promotional videos, reels, and other short-form video creatives based on your campaign goals.",
      },
      {
        question: "Can you create videos specifically for Instagram and Facebook?",
        answer:
          "Yes. We can create video ads in formats suited for platforms such as Instagram, Facebook, and YouTube, with the creative direction adapted to the platform and audience.",
      },
    ],
  },
];


export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
