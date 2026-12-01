# Excellence Education Academy – Goa

Official web application for **Excellence Education Academy**, Goa's premier **CTH (UK) Approved Centre** for Culinary Arts, Patisserie & Confectionery, Bartending, Front-of-House Service, and Cruise Hospitality in Alto Porvorim, Goa.

---

## Tech Stack

- **Framework:** [Next.js 16.4.5](https://nextjs.org/) (App Router, Cache Components, Partial Prefetching)
- **UI & Styling:** React 19.3.0, TypeScript 5, Tailwind CSS v4, `framer-motion`, `lucide-react`, `ogl`
- **Typography:** `Geist` & `Geist Mono` via `next/font/google`
- **Build & Lint:** Webpack (`next build --webpack`), ESLint 9 (`eslint-config-next`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

---

## Project Structure

```text
├── public/
│   ├── certificates/          # Official CTH (UK) Level 2 Diploma images
│   ├── eea-gallary/           # Campus reception, hot kitchen, and bakery lab photos
│   ├── gallary/               # Inauguration, live service, and campus event photos
│   ├── images/                # Hero atmosphere, courses, and blog images
│   └── testinomials/          # Graduate portraits, faculty portraits, and live practical photos
├── src/
│   ├── app/
│   │   ├── about/             # Institution profile, CTH pillars, faculty & diploma showcase
│   │   ├── actions/           # Server actions (admission/inquiry handling)
│   │   ├── blogs/             # The Culinary Journal index & [slug] article pages
│   │   ├── contact/           # Campus map, phone numbers, email, and hours
│   │   ├── courses/           # Courses catalog & [slug] detail pages
│   │   ├── enroll/            # Online enrollment & campus tour booking
│   │   ├── gallery/           # Full filterable campus & practicals gallery
│   │   ├── privacy-policy/    # Privacy Policy
│   │   ├── terms-of-admission/# Terms of Admission
│   │   ├── why-us/            # Academy differentiators & placement stats
│   │   ├── layout.tsx         # Root layout, global metadata & JSON-LD organization schema
│   │   ├── page.tsx           # Home page
│   │   ├── robots.ts          # /robots.txt generator
│   │   └── sitemap.ts         # /sitemap.xml generator
│   ├── components/            # Reusable UI sections (Hero, Header, Footer, CertificatesShowcase, etc.)
│   ├── data/                  # Typed data for courses, blogs, gallery, and certificates
│   └── lib/
│       └── seo.ts             # Shared buildPageMetadata() helper & site constants
├── next.config.js             # Cache Components, Turbopack CSS, and /blog -> /blogs redirects
└── package.json
```

---

## Key Features

- **Home Page & Interactive Hero:** Curved draggable curriculum marquee (`CurvedMobileMarquee`), transparent dotted-globe + UK flag + cruise ship atmosphere (`HeroAtmosphere`), and quick-contact Call/WhatsApp actions.
- **CTH (UK) Accreditation & Graduate Diplomas:** Dedicated `AccreditationBanner` and `CertificatesShowcase` featuring the diploma collection on Home and the full filterable 4-diploma showcase with a native top-layer `<dialog>` verification lightbox on `/about`.
- **Faculty & Student Testimonials:**
  - **Faculty & Instructional Advisors** (`/about`): Academic Head, Academic Co-ordinator, Patisserie & Confectionery Faculty, Master of Sommelier & Bartending Faculty, and Marketing & Growth Co-ordinator.
  - **Graduate Testimonials** (`Testimonials`): Slow horizontal marquee with unobstructed graduate portraits and CTH diploma details.
- **Interactive Campus Gallery:** Filterable bento gallery (`/gallery` and Home) covering Live Practicals, Kitchens & Labs, Campus & Hospitality, and Inauguration & Launch with a native `<dialog>` lightbox.
- **Courses & Culinary Journal:** Full course detail pages (`/courses/[slug]`) and 10+ long-form culinary/cruise career articles (`/blogs/[slug]`).

---

## SEO, Sitemap & Google Search Console

All SEO configuration is built natively with the Next.js App Router Metadata API:

- **`robots.txt`** ([src/app/robots.ts](src/app/robots.ts)): Allows `/` (disallows `/api/` and `/_next/`) and references `https://exceleduacademy.com/sitemap.xml`.
- **`sitemap.xml`** ([src/app/sitemap.ts](src/app/sitemap.ts)): Dynamically includes all 10 core routes, all canonical `/courses/<slug>` pages, and all `/blogs/<slug>` articles.
- **Page Metadata & OpenGraph** ([src/lib/seo.ts](src/lib/seo.ts)): Every route exports unique `title`, `description`, `keywords`, `alternates.canonical`, `openGraph` (`og:title`, `og:description`, `og:url`, `og:site_name`, `og:locale`, `og:type`, `og:image`), and `twitter` (`summary_large_image`) metadata.
- **Structured Data (JSON-LD):**
  - `EducationalOrganization` + `LocalBusiness` + `WebSite` in [src/app/layout.tsx](src/app/layout.tsx)
  - `Course` schema on `/courses/[slug]`
  - `Article` schema on `/blogs/[slug]`
- **Permanent Redirects** ([next.config.js](next.config.js)): `/blog` → `/blogs` and `/blog/:slug` → `/blogs/:slug` (`301`/`308`).

### Google Search Console Checklist
1. Verify **Domain property** `exceleduacademy.com` via DNS TXT record (or URL prefix `https://exceleduacademy.com`).
2. Submit `sitemap.xml` under **Indexing → Sitemaps**.
3. Ensure `www` and `http://` redirect permanently to `https://exceleduacademy.com` at the hosting/CDN layer.

---

## Campus & Contact

- **Address:** The Capital, 660/3, above Max Showroom, near O'Coqueiro Restaurant, Defence Colony, Alto Porvorim, Goa 403521
- **Phone (Mobile):** `+91 8329208271`
- **Phone (Landline):** `0832 2418414`
- **Email:** `contact@exceleduacademy.com`
- **Hours:** Monday – Saturday, 10:00 AM – 6:00 PM
