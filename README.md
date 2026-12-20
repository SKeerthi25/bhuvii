# Bhuvi Private Ltd — Official Website

A premium, fully responsive multi-page **Next.js (App Router) + TypeScript + Tailwind CSS** website for **Bhuvi Private Ltd** (Company No. `17431461`, registered in England & Wales), Bilston & West Midlands.

---

## Brand & Design System

- **Primary Colours**: Deep Forest Green (`#1F4D2B`), Leaf Green (`#6BAA4F`), Cream / Stone (`#F6F3EC`), Charcoal (`#1E2420`), Soft Gold accent (`#C5A059`).
- **Typography**: `Playfair Display` (serif headings) + `Inter` (clean sans-serif body) via `next/font/google`.
- **Responsive**: Mobile-first design with hamburger menu, sticky mobile **Call Now / WhatsApp** bar, desktop floating WhatsApp button, cookie consent banner, and global "Request a Free Quote" modal.

---

## Folder Structure

```text
bhuvi/
├── public/
│   └── images/                 # Local high-res brand & landscaping photography
│       ├── hero-1.jpg
│       ├── director-portrait.jpg
│       ├── garden-before.jpg
│       ├── garden-after.jpg
│       ├── service-patio.jpg
│       └── service-pond.jpg
├── src/
│   ├── app/
│   │   ├── page.tsx            # Home page (13 rich sections)
│   │   ├── layout.tsx          # Fonts, SEO metadata, GA4 placeholder, JSON-LD
│   │   ├── globals.css         # Tailwind design tokens & button utilities
│   │   ├── robots.ts           # Dynamic robots.txt
│   │   ├── sitemap.ts          # Dynamic XML sitemap (all static & dynamic routes)
│   │   ├── not-found.tsx       # Custom 404 page
│   │   ├── thank-you/          # Post-submission Thank You page
│   │   ├── about/              # About Us + /director + /team + /why-choose-us
│   │   ├── services/           # Services overview + /services/[slug] (12 pages)
│   │   ├── projects/           # Filterable gallery, lightbox & before/after slider
│   │   ├── case-studies/       # Case studies list + 3 full project stories
│   │   ├── process/            # 6-step landscaping journey
│   │   ├── pricing/            # Basic, Standard, Premium plans + custom quote
│   │   ├── quote/              # 3-step Quote Form with photo attachment & honeypot
│   │   ├── areas/              # Areas We Cover + /areas/[slug] (7 local SEO pages)
│   │   ├── inspiration/        # Seasonal garden lookbook
│   │   ├── blog/               # Blog listing + 4 starter articles
│   │   ├── reviews/            # Star-rated reviews & Google Review link
│   │   ├── faq/                # Grouped accordion FAQs
│   │   ├── careers/            # Opportunities + application form
│   │   ├── contact/            # Contact form, Bilston map, click-to-call/email
│   │   ├── privacy-policy/     # UK GDPR compliant Privacy Policy
│   │   ├── cookie-policy/      # UK Cookie Policy
│   │   ├── terms/              # Terms & Conditions
│   │   └── api/contact/route.ts # Form submission handler (Nodemailer SMTP + honeypot)
│   ├── components/             # Reusable Header, Footer, Modals, Sliders, Counters
│   └── lib/
│       ├── site-config.ts      # Business details, Director profile & editable fields
│       ├── services-data.ts    # All 12 services structured data
│       ├── areas-data.ts       # All 7 West Midlands towns local SEO copy
│       ├── content-data.ts     # Projects, case studies, blog, reviews, team, FAQs
│       └── utils.ts
├── .env.example                # Environment variable template
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Create environment file**:
   Copy `.env.example` to `.env.local` and fill in your credentials.
3. **Start development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
4. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## Email Form Configuration (`Bvivekkumar44@gmail.com`)

All forms (Quick Quote Modal, 3-Step Free Quote Page, Contact Form, Careers Application, Newsletter) submit to `/api/contact`.

To enable live email delivery via Gmail:
1. Enable 2-Step Verification on your Google Account.
2. Create an **App Password** under Google Account → Security → App Passwords.
3. Add these environment variables to `.env.local` (and in Vercel / Netlify project settings):
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=Bvivekkumar44@gmail.com
   SMTP_PASS=your-16-character-app-password
   CONTACT_TO_EMAIL=Bvivekkumar44@gmail.com
   ```
*(When SMTP variables are omitted in local testing, submissions succeed gracefully and log to the server console.)*

---

## Easy Editing Guide

- **Director qualifications, experience, portrait & message**: edit `SITE_CONFIG.director` in `src/lib/site-config.ts`.
- **Team members**: edit `TEAM_MEMBERS` in `src/lib/content-data.ts`.
- **Google Reviews link & social URLs**: edit `SITE_CONFIG.socials` in `src/lib/site-config.ts`.
- **Images**: replace any `.jpg` file inside `public/images/` keeping the same filename.
- **Google Analytics**: set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in your environment variables.

---

## Deploying to Vercel & Connecting `www.Bhuviprivate.co.uk`

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import the repository.
3. Add your environment variables from `.env.example` (including `NEXT_PUBLIC_SITE_URL=https://www.bhuviprivate.co.uk`).
4. Click **Deploy**.
5. Go to **Project Settings → Domains**, add `bhuviprivate.co.uk` and `www.bhuviprivate.co.uk`, and update the DNS A/CNAME records at your domain registrar as shown by Vercel.
