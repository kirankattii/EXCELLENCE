| Feature | Status | Notes |
| --- | --- | --- |
| Dynamic metadata | Verified | Static `metadata` on all static routes and `generateMetadata` on `/courses/[slug]` and `/blogs/[slug]`. |
| Sitemap.xml | Verified | sitemap.ts includes all 10 static routes, all course slugs, and all blog slugs. |
| Robots.txt | Updated | robots.ts allows `/` (including `/_next/` assets) and disallows `/api/`. |
| Canonical URLs | Verified | `metadataBase` set in layout.tsx; `alternates.canonical` set on every page. |
| Open Graph tags | Updated | Fixed asset dimensions and added `locale: "en_IN"` on dynamic blog pages. |
| Twitter/X cards | Verified | `summary_large_image` with title, description, and image across all pages. |
| Image optimization | Updated | All images use `next/image`; enabled `avif`/`webp` in next.config.js. |
| Semantic HTML | Updated | `<header>`, `<main>`, `<footer>`, `<nav>`, and single `<h1>` per page. |
| 404 page | Added | Custom not-found.tsx with `noindex, follow`. |
| Redirect management | Updated | Permanent redirects in next.config.js + fixed broken RPL link in Hero.tsx. |
| HTTPS | Updated | Added HSTS header in next.config.js (`SITE_URL` uses `https://`; TLS termination is handled by your hosting provider). |
| Mobile responsiveness | Verified | `viewport` with `device-width` and `initialScale: 1` in layout.tsx and responsive Tailwind layouts. |
| Core Web Vitals | Verified | `next/font` (`Geist`, `Geist_Mono`), `next/image` with `avif`/`webp`, and static/partial prerendering verified via `npm run build` (`41/41` routes). |




| Feature | Status | Notes |
| --- | --- | --- |
| Keyword optimization | Verified | Targeted Goa, CTH-UK, culinary, patisserie, bartending, and cruise hospitality keywords per page. |
| SEO title | Updated | Replaced generic titles (`About Us`, `Courses`, `Contact Us`, `Why Us`, `Gallery`, `Enroll Online`) with keyword-rich titles. |
| Meta description | Verified | Unique, descriptive meta descriptions on every static and dynamic route. |
| H1 optimization | Verified | Single `<h1>` per page across all routes. |
| H2/H3 structure | Verified | Clear `H2`/`H3` section hierarchy across home, courses, blogs, and info pages. |
| Image ALT text | Verified | Descriptive `alt` text on all meaningful `<Image>` elements (`alt=""` only on decorative/aria-hidden clones). |
| Internal linking | Verified | Cross-links between Home, `/courses`, `/courses/[slug]`, `/blogs`, `/blogs/[slug]`, `/enroll`, and `/contact`. |
| Breadcrumb navigation | Updated | Visual `<nav aria-label="Breadcrumb">` plus `BreadcrumbList` JSON-LD on key pages. |
| SEO-friendly URLs | Verified | Readable kebab-case slugs (e.g., `/courses/diploma-in-culinary-skills`, `/blogs/how-cth-uk-culinary-diploma-opens-global-chef-careers`). |
| Content freshness | Verified | Sitemap `lastModified` (`2026-12-01`) and blog publish/update dates are current. |
| FAQ sections | Updated | `FAQPage` schema + FAQ sections on courses/page.tsx and blogs/[slug]/page.tsx. |
| Related articles | Verified | Related articles and related courses rendered on blogs/[slug]/page.tsx and courses/[slug]/page.tsx. |
| Contextual anchor text | Updated | Descriptive link labels across navigation, CTAs, and related article cards. |

| Schema Type | Status | Where Used |
| --- | --- | --- |
| Organization / EducationalOrganization | Active | Global `@graph` in layout.tsx |
| WebSite | Active | Global `@graph` in layout.tsx |
| LocalBusiness | Active | Global `@graph` in layout.tsx (dual-typed with `EducationalOrganization`) |
| Article (`BlogPosting`) | Active | blogs/[slug]/page.tsx |
| Person | Active | Nested `author` (`@type: "Person"`, `jobTitle`, `worksFor`) in blogs/[slug]/page.tsx |
| BreadcrumbList | Active | All 11 inner routes (`/courses`, `/courses/[slug]`, `/blogs`, `/blogs/[slug]`, `/about`, `/contact`, `/enroll`, `/why-us`, `/gallery`, `/privacy-policy`, `/terms-of-admission`) |
| Course / ItemList | Active | `ItemList` on courses/page.tsx and `Course` + `CourseInstance` on courses/[slug]/page.tsx |
| FAQPage | Active | courses/page.tsx and blogs/[slug]/page.tsx |
| Product / Service / Event / VideoObject / SoftwareApplication | N/A | Intentionally omitted (no e-commerce products, dated events, video embeds, or software apps on the site; educational programs use `Course` instead of generic `Service`/`Product`). |