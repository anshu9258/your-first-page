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
  {
    slug: "rank-business-on-google-maps-gorakhpur",
    metaTitle: "How to Rank Your Business #1 on Google Maps in Gorakhpur (2026 Guide)",
    metaDescription:
      "Want more local calls and store visits? Learn how to rank your business #1 on Google Maps in Gorakhpur with proven Google Business Profile & Local SEO tips by Your First Page.",
    title: "How to Rank Your Business #1 on Google Maps in Gorakhpur (2026 Local SEO Guide)",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "p",
        text: "Whenever customers in Gorakhpur search for a nearby clinic, coaching institute, showroom, restaurant or service provider, the very first thing they see on Google is the **Local 3 Pack**, the top three businesses listed on Google Maps.",
      },
      {
        type: "p",
        text: "Research shows that over **70% of local clicks and phone calls** go to those top three map listings. If your business is buried at number 8 or 15, your competitors are taking your daily customers.",
      },
      {
        type: "p",
        text: "In this step by step 2026 Local SEO guide, we share the exact strategies our team uses to help businesses rank #1 on Google Maps in Gorakhpur.",
      },

      { type: "h2", text: "1. Claim and Completely Optimize Your Google Business Profile (GBP)" },
      {
        type: "p",
        text: "An incomplete profile tells Google that your business may not be active or trustworthy. Make sure every section of your Google Business Profile is 100% filled out:",
      },
      {
        type: "ul",
        items: [
          "**Exact Business Name:** Use your real world brand name and avoid stuffing extra keywords into the title, as Google can suspend profiles for keyword spamming.",
          "**Primary & Secondary Categories:** Choose the most accurate primary category (e.g., Dental Clinic, Real Estate Agency or Website Designer) and add relevant secondary categories.",
          "**Complete Service List:** Add every individual service you offer along with clear, keyword rich descriptions.",
          "**Accurate NAP (Name, Address, Phone):** Ensure your business name, Gorakhpur street address (such as Mohaddipur, Golghar, Betiyahata or Asuran Chowk) and phone number match exactly across your website and local directories.",
        ],
      },

      { type: "h2", text: "2. Collect Keyword Rich Google Reviews Consistently" },
      {
        type: "p",
        text: "Reviews are one of the strongest ranking factors for Google Maps, not just the star rating, but **what customers write inside the review**.",
      },
      {
        type: "ul",
        items: [
          'Ask satisfied clients to mention the specific service they took and your city in their feedback (for example: "Best digital marketing and website service in Gorakhpur").',
          "Never buy fake reviews or post dozens of reviews in a single day, aim for **2 to 4 genuine reviews every week**.",
          "**Reply to Every Review:** Respond within 24 hours to both positive and negative reviews, naturally thanking the customer and mentioning your service and Gorakhpur location.",
        ],
      },

      { type: "h2", text: "3. Publish Weekly Google Business Profile Posts & Real Photos" },
      {
        type: "p",
        text: "Google rewards active local businesses. Treating your profile like a static listing slows down your ranking growth.",
      },
      {
        type: "ul",
        items: [
          "**Post Weekly Updates:** Share offers, service highlights, client milestones or blog links every week using the **Posts** feature on your dashboard.",
          "**Upload Real Photos Regularly:** Add clear photos of your office exterior, team working, products or completed projects instead of generic stock images. Real local photos increase trust and boost direction requests.",
        ],
      },

      { type: "h2", text: "4. Build Strong Local Citations & Directory Listings" },
      {
        type: "p",
        text: "Google cross checks your business details across trusted Indian business platforms to verify your authority. List your business with identical Name, Address and Phone details on:",
      },
      {
        type: "ul",
        items: ["IndiaMART", "Justdial", "Sulekha", "Clutch & industry specific directories"],
      },
      {
        type: "p",
        text: "Consistent citations strengthen your local prominence and help push your listing into the Top 3 Map Pack.",
      },

      { type: "h2", text: "5. Connect Your GBP to a Fast, Local SEO Optimized Website" },
      {
        type: "p",
        text: "Your website and your Google Business Profile work together. When your website clearly mentions your Gorakhpur location, embeds your Google Map and has dedicated pages for each service, Google ranks your map profile higher.",
      },
      {
        type: "p",
        text: "At **Your First Page**, we build fast, mobile friendly websites paired with dedicated [Google Business Profile management](/services/google-business-profile) and [Local SEO services in Gorakhpur](/services/seo) so your business dominates both Google Maps and organic search results.",
      },

      { type: "h2", text: "Frequently Asked Questions (FAQs)" },
      {
        type: "faq",
        q: "How long does it take to rank #1 on Google Maps in Gorakhpur?",
        a: "With proper profile optimization, consistent weekly posts and regular customer reviews, most local businesses start seeing noticeable movement in **4 to 8 weeks**, depending on competition in their category.",
      },
      {
        type: "faq",
        q: "Why is my business not showing on Google Maps even after verification?",
        a: "Common reasons include an incomplete profile, wrong primary category, zero recent reviews or a website lacking local relevance. A complete Local SEO audit quickly identifies what is holding your ranking back.",
      },
      {
        type: "faq",
        q: "Do I need a website to rank on Google Maps?",
        a: "While a Google Business Profile can appear without a website, having a fast, SEO optimized website gives you a massive ranking advantage over competitors in Gorakhpur.",
      },

      { type: "h2", text: "Want Your Business in Gorakhpur's Top 3 Google Map Results?" },
      {
        type: "p",
        text: "Stop losing local customers to competitors who rank above you. Let **Your First Page** optimize your Google Business Profile and build a steady stream of daily calls and enquiries.",
      },
      {
        type: "ul",
        items: [
          "**Explore Our GMB & Local SEO Services:** [https://yourfirstpage.in/services/google-business-profile](/services/google-business-profile)",
          "**Book a Free Local SEO Audit:** [https://yourfirstpage.in/](/)",
        ],
      },
    ],
  },
  {
    slug: "google-ads-vs-meta-ads-gorakhpur",
    metaTitle:
      "Google Ads vs Facebook & Instagram Ads: Which is Best for Businesses in Gorakhpur? (2026)",
    metaDescription:
      "Confused between Google Ads and Meta Ads? Compare costs, lead quality, and ROI to choose the best paid advertising strategy for your Gorakhpur business with Your First Page.",
    title: "Google Ads vs Facebook & Instagram Ads: Which is Best for Businesses in Gorakhpur?",
    publishedAt: "2026-12-21",
    blocks: [
      {
        type: "p",
        text: 'If you run a clinic, coaching institute, showroom, real estate office or retail store in Gorakhpur and want fast leads, you have probably wondered: **"Should I invest in Google Ads or Facebook & Instagram (Meta) Ads?"**',
      },
      {
        type: "p",
        text: "Both platforms are powerful, both reach thousands of potential customers in Gorakhpur every single day, and both can deliver great ROI **when used for the right business goal**. Spending money on the wrong platform, however, can drain your budget with clicks that never turn into paying customers.",
      },
      {
        type: "p",
        text: "In this practical 2026 guide, we break down the real differences between Google Ads and Meta Ads so you can decide where your marketing budget belongs.",
      },

      { type: "h2", text: "Quick Comparison: Google Ads vs. Meta Ads" },
      {
        type: "table",
        head: ["Feature", "Google Ads (Search Ads)", "Facebook & Instagram Ads (Meta Ads)"],
        rows: [
          [
            "User Intent",
            "High intent (people actively searching right now)",
            "Discovery / interest (people scrolling their feed)",
          ],
          [
            "Best Example",
            '"Dentist near me in Gorakhpur" or "Best website developer"',
            "Showing a new showroom offer or clothing collection video",
          ],
          [
            "Lead Quality",
            "Very high (ready to call or buy immediately)",
            "Medium to high (needs follow-up or a strong offer)",
          ],
          [
            "Visuals Needed",
            "Text-based search ads + call buttons",
            "Eye-catching images, Reels and videos",
          ],
          [
            "Speed of Results",
            "Immediate phone calls & inquiries",
            "Fast reach, awareness & WhatsApp messages",
          ],
        ],
      },

      { type: "h2", text: "When Should You Choose Google Ads?" },
      {
        type: "p",
        text: "Google Ads is **intent-based marketing**. You only show up when someone in Gorakhpur types a specific problem or service into Google.",
      },
      { type: "p", text: "**Google Ads works best for:**" },
      {
        type: "ul",
        items: [
          "**Urgent & High-Value Services:** Hospitals, dental clinics, diagnostic centers, plumbers, AC repair, legal/CA services.",
          "**B2B & Professional Services:** Website development, SEO agencies, interior designers, solar companies, and real estate developers.",
          "**Direct Phone Calls:** With call-only and search campaigns, customers click your ad and dial your number directly.",
        ],
      },
      {
        type: "p",
        text: "If your customers already search Google for what you sell, partnering with a dedicated [Google Ads and digital marketing agency in Gorakhpur](/services/google-ads) helps you capture those high-intent buyers before your competitors do.",
      },

      { type: "h2", text: "When Should You Choose Facebook & Instagram (Meta) Ads?" },
      {
        type: "p",
        text: "Meta Ads is **interest-based marketing**. Users aren't searching for your product. You interrupt their scroll with a compelling offer, video, or transformation story.",
      },
      { type: "p", text: "**Facebook & Instagram Ads work best for:**" },
      {
        type: "ul",
        items: [
          "**Visual & Lifestyle Businesses:** Boutiques, salons, restaurants, gyms, bakeries, jewelry stores and car/bike showrooms.",
          "**Brand Awareness & New Launches:** Grand openings, seasonal discounts, festival offers and coaching batch announcements.",
          "**Retargeting:** Showing follow-up ads to people who already visited your website or Instagram page.",
        ],
      },
      {
        type: "p",
        text: "To get real leads instead of just empty likes, your creatives and audience targeting must be built strategically by an experienced [social media marketing team](/services/social-media-marketing).",
      },

      { type: "h2", text: "Which One Gives Better ROI in Gorakhpur?" },
      {
        type: "p",
        text: "The honest answer depends on your goal and monthly budget:",
      },
      {
        type: "ul",
        items: [
          "**If you want immediate, ready-to-buy phone calls:** Start with **Google Ads**. Even a smaller daily budget can bring high-intent local inquiries because you only pay when someone searches and clicks.",
          "**If you want brand visibility, WhatsApp messages, and visual promotions:** Start with **Instagram & Facebook Ads**. They typically give you a lower cost per reach and work well for local offers.",
          "**For maximum growth (the winning combo):** Run **Google Ads** to capture active searchers and use **Meta Ads** to retarget those website visitors on Instagram and Facebook until they contact you.",
        ],
      },

      { type: "h2", text: "Frequently Asked Questions (FAQs)" },
      {
        type: "faq",
        q: "What is the minimum budget required to run Google or Meta Ads in Gorakhpur?",
        a: "Most local businesses in Gorakhpur start with **₹500 to ₹1,000 per day** in ad spend to test keywords, creatives and gather real lead data before scaling up what works.",
      },
      {
        type: "faq",
        q: "Can I run ads without a website?",
        a: "You can run click-to-WhatsApp or call ads on Meta and Google Business Profile, but sending paid traffic to a fast, mobile-friendly landing page or [website](/services/website-development) significantly improves lead quality and lowers your cost per lead.",
      },
      {
        type: "faq",
        q: "How fast will I start getting leads?",
        a: "Once your campaign is approved and live, you can start receiving phone calls, WhatsApp chats, and form inquiries within the **first 24 to 48 hours**.",
      },

      { type: "h2", text: "Want Better ROI From Your Ad Budget in Gorakhpur?" },
      {
        type: "p",
        text: 'Don\'t waste money boosting random posts or clicking "auto-setup" on Google Ads. Let **Your First Page** build and manage data-driven ad campaigns designed to bring real calls and paying customers.',
      },
      {
        type: "ul",
        items: [
          "**Explore Our Digital Marketing Services:** [https://yourfirstpage.in/services/digital-marketing](/services/digital-marketing)",
          "**Book a Free Strategy Consultation:** [https://yourfirstpage.in/](/)",
        ],
      },
    ],
  },
  {
    slug: "best-digital-marketing-agency-in-gorakhpur",
    metaTitle:
      "How to Choose the Best Digital Marketing & Web Design Agency in Gorakhpur (2026 Checklist)",
    metaDescription:
      "Looking for a reliable digital marketing or website design agency in Gorakhpur? Use this practical 2026 checklist to compare SEO, Google Ads, pricing and portfolio before you hire.",
    title: "How to Choose the Best Digital Marketing & Web Design Agency in Gorakhpur (2026 Checklist)",
    publishedAt: "2026-12-30",
    blocks: [
      {
        type: "p",
        text: "Hiring the right agency can double your inquiries, grow your brand online, and give you a steady stream of local customers. Hiring the wrong one, however, often leads to wasted ad budgets, slow template websites and zero measurable ROI.",
      },
      {
        type: "p",
        text: "If you are trying to choose the **best digital marketing agency in Gorakhpur** for your website and online marketing, use this practical 2026 checklist before signing any contract.",
      },

      { type: "h2", text: "1. Check Their Live Portfolio & Local Track Record" },
      {
        type: "p",
        text: "Never rely only on promises or stock mockups. Ask the agency to show real, live websites and campaigns they have built, ideally for businesses in Gorakhpur or nearby cities.",
      },
      {
        type: "ul",
        items: [
          "Open their client websites on your **mobile phone** and check how fast they load.",
          "Check whether the sites look clean, professional and have clear WhatsApp or Call buttons.",
          "Look at their own Google Business Profile reviews and online presence. If an agency cannot rank itself on Google, it will struggle to rank your business.",
        ],
      },

      { type: "h2", text: "2. Ask About Built-In SEO & Mobile-First Design" },
      {
        type: "p",
        text: "A good looking website alone will not bring customers. When hiring for [website design in Gorakhpur](/services/website-development), confirm that the agency includes:",
      },
      {
        type: "ul",
        items: [
          "**Fast, responsive mobile layout** (over 80% of local customers search on their phones).",
          "**Technical & On-Page SEO setup** (proper Meta Titles, Meta Descriptions, heading structure and Google Search Console indexing).",
          "**Full domain & website ownership** registered strictly in your business name.",
        ],
      },

      { type: "h2", text: "3. Look for Transparent Pricing & Clear Deliverables" },
      {
        type: "p",
        text: 'Be cautious of agencies offering suspiciously cheap packages with vague promises like "Guaranteed #1 ranking in 7 days." Real SEO and sustainable marketing take structured work. A trustworthy SEO company in Gorakhpur will clearly explain:',
      },
      {
        type: "ul",
        items: [
          "Exact scope of work (number of pages, GMB updates, blog posts or ad campaigns).",
          "Monthly reporting metrics (clicks, impressions, phone calls and leads, not just vanity likes).",
          "Clear renewal costs for domain, hosting or ongoing maintenance.",
        ],
      },

      { type: "h2", text: "4. Evaluate Their Local SEO & Paid Ads Strategy" },
      {
        type: "p",
        text: "Different businesses need different growth channels. The right agency offering digital marketing services in Gorakhpur should recommend a tailored mix rather than a one size fits all package:",
      },
      {
        type: "ul",
        items: [
          "**Local SEO & Google Maps:** Essential for clinics, schools, showrooms, hotels and local service providers looking for free daily calls via [SEO services in Gorakhpur](/services/seo).",
          "**Google Ads & Social Media Marketing:** Best for fast leads, seasonal offers and brand launches managed by an experienced [digital marketing team](/services/digital-marketing).",
        ],
      },

      { type: "h2", text: "5. Direct Communication & Post-Launch Support" },
      {
        type: "p",
        text: "Working with a local team in Gorakhpur gives you a huge advantage over distant call center agencies. Make sure you know who will handle your account, how quickly they respond to updates and what post-launch support is included once your website or campaign goes live.",
      },

      { type: "h2", text: "Why Local Businesses Choose Your First Page" },
      {
        type: "p",
        text: "At **Your First Page**, we partner with clinics, schools, showrooms, startups and growing brands in Gorakhpur to build high speed SEO websites, rank on Google's First Page and run ROI focused ad campaigns.",
      },
      {
        type: "ul",
        items: [
          "**Custom, SEO Ready Websites** built for speed and lead conversion.",
          "**Transparent Reporting** using real Google Search Console and Google Business Profile data.",
          "**Complete Digital Ecosystem** under one roof: Web Design, Local SEO, Google Ads, Social Media and Brand Identity.",
        ],
      },

      { type: "h2", text: "Frequently Asked Questions (FAQs)" },
      {
        type: "faq",
        q: "How much does digital marketing cost in Gorakhpur?",
        a: "Pricing depends on your goals and channels. Local SEO, Google Business Profile management and social media packages are tailored monthly based on competition, while ad spend on Google or Meta is paid directly according to your daily budget.",
      },
      {
        type: "faq",
        q: "Should I hire a freelancer or a digital marketing agency?",
        a: "A freelancer can handle a single small task, whereas a full service agency gives you a coordinated team covering web development, technical SEO, content and paid ads under one strategy.",
      },
      {
        type: "faq",
        q: "How do I verify if an agency's SEO is actually working?",
        a: "Ask for monthly Google Search Console reports showing real clicks, keyword positions and impressions along with Google Business Profile calls, direction requests and website inquiries.",
      },

      { type: "h2", text: "Ready to Grow Your Business Online?" },
      {
        type: "p",
        text: "Partner with a local agency focused on real leads and measurable growth.",
      },
      {
        type: "ul",
        items: [
          "**Explore All Services:** [https://yourfirstpage.in/services](/services)",
          "**Book a Free Strategy Call:** [https://yourfirstpage.in/](/)",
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
