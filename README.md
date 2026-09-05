# Your First Page — Website

Production Next.js rebuild of yourfirstpage.in — a website development, SEO, and
digital marketing agency based in Gorakhpur, Uttar Pradesh.

This project was generated as source code only. It has **not** been installed,
built, or deployed by the assistant that wrote it — run the steps below
yourself to verify everything compiles.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS
- Motion for React (animations)
- Zod (validation)
- Prisma + PostgreSQL (contact leads, testimonials, portfolio, FAQs)
- lucide-react (icons)

## Project structure

```
src/
  app/                  Routes (App Router)
    page.tsx            Home
    about-us/           About page
    services/           Services index + /services/[slug] dynamic pages
    contact/            Contact page
    portfolio/          Portfolio (reads published projects from the DB)
    api/contact/        POST endpoint for the contact form
    sitemap.ts          Dynamic sitemap.xml
    robots.ts           robots.txt
    not-found.tsx        404 page
    error.tsx            Global error boundary
  components/
    layout/             Header, Footer, WhatsApp float button
    navigation/          Mobile menu
    hero/                Hero section
    sections/            About, Process, WhyChooseUs, CtaBand, ContactSection
    services/            ServiceCard, ServicesGrid
    forms/               ContactForm
    animations/           Motion variants + Reveal wrapper
    ui/                  Button
  data/                 Typed content: services.ts, process.ts, site.ts
  lib/                  validations.ts (Zod), prisma.ts, rate-limit.ts
  types/                Shared TypeScript types
  hooks/                useScrolled
prisma/
  schema.prisma         Database models
```

## Getting started (local development)

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   At minimum, set `DATABASE_URL` to a real PostgreSQL connection string.
   A free local option is `docker run --name yfp-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres`,
   then `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/your_first_page"`.

3. **Set up the database**

   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

4. **Run the dev server**

   ```bash
   npm run dev
   ```

   Visit `http://localhost:3000`.

5. **Before committing / deploying, run these and fix everything they report**
   (the assistant has not run these — do not assume the code is error-free
   until you have):

   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

## Adding real portfolio projects / testimonials

The `/portfolio` page reads `PortfolioProject` rows where `isPublished: true`.
Nothing fabricated is hardcoded — the page shows an honest empty state until
you add real, verified projects. Use Prisma Studio to add them:

```bash
npx prisma studio
```

Set `isPublished: true` only once a project is confirmed accurate. The same
pattern applies to `Testimonial` — only real testimonials, reviewed before
publishing.

## Preserving SEO from the old WordPress site

`next.config.mjs` includes 301 redirects for the previously indexed URLs:

- `/website-developer-in-gorakhpur` → `/services/website-development`
- `/seo-services-in-gorakhpur` → `/services/seo`
- `/social-media-ads-in-gorakhpur` → `/services/social-media-marketing`
- `/gmb-expert-in-gorakhpur` → `/services/google-business-profile`

If you find other indexed URLs in Google Search Console after migrating,
add matching entries to the `redirects()` array before launch.

## Deployment

### Vercel (recommended for Next.js)

1. Push this repository to GitHub.
2. Import the repo at vercel.com → New Project.
3. Add all variables from `.env.example` in Project Settings → Environment
   Variables (use a managed Postgres provider such as Neon, Supabase, or
   Vercel Postgres for `DATABASE_URL` — a local Docker database won't be
   reachable from Vercel).
4. Deploy. Vercel runs `npm run build` automatically.
5. Run `npx prisma migrate deploy` against the production database (via a
   one-off script or a CI step) before first launch.

### Hostinger (VPS / Node hosting)

1. Provision a PostgreSQL database (Hostinger's managed DB or an external
   provider) and set `DATABASE_URL` accordingly.
2. On the server: `git clone`, `npm install`, `npm run build`.
3. Run `npx prisma migrate deploy`.
4. Start with `npm run start` behind a process manager (pm2) and reverse
   proxy (nginx) on port 3000, or use Hostinger's Node.js app hosting if
   available.
5. Point DNS/the domain at the server and issue an SSL certificate.

## Notes on scope

- Analytics (`NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`, `NEXT_PUBLIC_META_PIXEL_ID`)
  are read from env vars but not wired into a script tag — add your
  provider's snippet in `src/app/layout.tsx` once you have real IDs.
- The contact API route persists leads via Prisma but does not send email
  notifications — plug in a provider (Resend, SES, etc.) in
  `src/app/api/contact/route.ts` if you want that.
- Rate limiting is in-memory (`src/lib/rate-limit.ts`), which is fine for a
  single Node process but won't share state across serverless instances. If
  you deploy to Vercel and see abuse, swap it for Upstash Redis rate limiting.
- An admin dashboard was intentionally not built — the schema and Prisma
  Studio give you a working way to manage leads/testimonials/portfolio now,
  without committing to unnecessary admin UI complexity up front.
