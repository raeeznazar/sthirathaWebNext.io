# Sthiratha — Press & Digital Printing Website

A fast, SEO-friendly marketing website for **Sthiratha Press & Digital Printing**, a Kozhikode (Calicut) printing house founded in 1980. It offers digital and offset printing, binding, lamination, ID card printing, pre-ink stamps, DTP and office stationery.

The site's goal is to turn visitors into WhatsApp, phone and email enquiries. It is mobile-first, available in six languages, and exported as static files.

---

## Features

- Hero with a single optimised LCP image, trust strip and one-tap WhatsApp / Call actions
- Service cards grouped into four categories, each linking to a dedicated SEO landing page
- Seven service landing pages (ID cards, pre-inked stamps, digital printing, offset printing, binding and lamination, photocopy and scanning, DTP and design), each with FAQs and structured data
- Why Us, Our Process, FAQ and Contact sections, plus an About page, Terms and Privacy Policy
- Contact form: WhatsApp (primary) or email through EmailJS (no backend); honeypot spam field
- **Six languages** with i18next: English, Hindi, Malayalam, Arabic (right-to-left), French and Spanish
- Mobile sticky Call / WhatsApp bar, mobile menu, "open now" status, scroll progress and back-to-top (desktop)
- SEO: per-page metadata, Open Graph and Twitter cards, canonical URLs, JSON-LD (`PrintShop`, `Service`, `BreadcrumbList`, `FAQPage`), `sitemap.xml`, `robots.txt`
- **Seasonal decorations** that switch on by themselves (see below)
- No fabricated content: no prices, ratings, reviews or delivery promises (see `PRODUCT.md`)

---

## Tech stack

| Category | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router, static export) |
| Language | TypeScript (strict) |
| UI | React 19, [Tailwind CSS 3](https://tailwindcss.com/) |
| Fonts | `next/font`: Poppins, Source Serif 4, Noto Sans Devanagari / Malayalam / Arabic |
| Translations | [i18next](https://www.i18next.com/) + react-i18next |
| Contact form | [EmailJS](https://www.emailjs.com/) (`@emailjs/browser`), loaded only on submit |
| Tests | [Vitest](https://vitest.dev/) |
| Formatting / linting | Prettier, ESLint (`eslint-config-next`) |
| Hosting | Netlify (`netlify.toml`) and GitHub Pages (`.github/workflows/deploy.yml`) |

Animations are CSS only (scroll reveal via `IntersectionObserver`); there is no animation library.

---

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev           # Development server
npm run build         # Static export into ./out
npm run lint          # ESLint
npm test              # Vitest (locale parity, SEO helpers, service pages)
npm run format        # Prettier, write
npm run format:check  # Prettier, check only
```

`next build` writes the finished site to `out/`. To preview it, serve that folder with any static server, for example `python3 -m http.server 4173` inside `out/`. A plain static server does not map clean URLs, so open pages as `/about.html` locally. Netlify serves `/about` correctly.

---

## Project structure

```
src/
├── app/                      # App Router pages and routes
│   ├── layout.tsx            # Fonts, metadata, JSON-LD, language boot script, providers
│   ├── page.tsx              # Home (FAQPage JSON-LD)
│   ├── about/                # About page
│   ├── services/[slug]/      # One static landing page per entry in data/service-pages.ts
│   ├── terms/, privacy-policy/
│   ├── aboutUs-details/      # Old URL: noindex page that redirects to /about
│   ├── error.tsx, not-found.tsx
│   └── robots.ts, sitemap.ts
├── components/
│   ├── layout/               # Header, Footer, ActionBar, LanguageSwitcher, BackToTop, ...
│   ├── sections/             # Hero, Services, WhyUs, Process, Faq, Contact, ContactForm, ...
│   ├── festive/              # Seasonal banner, corner ornaments and artwork
│   ├── motion/Reveal.tsx     # CSS scroll-reveal wrapper
│   └── ui/                   # Container, Icon, SectionHeading, Breadcrumbs, OpenNow, CmykStripe
├── data/                     # English source content: services, service pages, FAQ, process
├── i18n/
│   ├── config.ts             # Language list, storage key, RTL flags
│   ├── client.ts             # i18next setup, lazy loaders, setLanguage
│   ├── I18nProvider.tsx      # Applies saved or browser language after hydration
│   ├── tArray.ts             # Typed helper for list translations
│   └── locales/              # en, hi, ml, ar, fr, es (identical key structure)
└── lib/                      # constants (contact info, nav), festivals, seo, jsonLd, logger, asset-path
```

Root documents:

- `PRODUCT.md`: product truth (users, positioning, what must never be shown)
- `DESIGN.md` and `.impeccable/design.json`: the visual design system
- `netlify.toml`: redirects, security headers, caching, and a report-only Content-Security-Policy

---

## Editing content

| To change | Edit |
|---|---|
| Phone, email, address, hours, WhatsApp number, navigation | `src/lib/constants.ts` |
| Service names and descriptions (English source) | `src/data/services.ts` |
| SEO landing page text, titles, FAQs | `src/data/service-pages.ts` |
| Any visible text in a language | `src/i18n/locales/<code>.json` |
| Service photos | `public/images/services/` (and the `image` and `alt` fields in `services.ts`) |

Every locale file must have exactly the same keys as `en.json`. `npm test` checks this.

### Adding a language

1. Add it to `LANGUAGES` in `src/i18n/config.ts` (set `dir: "rtl"` if needed).
2. Create `src/i18n/locales/<code>.json` with the same keys as `en.json`.
3. Register its loader in `LOADERS` in `src/i18n/client.ts`.
4. If it needs a new script font, add it in `src/app/layout.tsx` with `preload: false`.
5. Run `npm test`.

### How translation works (and its SEO limit)

English is bundled and rendered into the static HTML. Other languages load on demand in the browser, based on the visitor's saved choice or browser language. Google indexes the **English** content only, because translations are applied client-side without separate URLs. Ranking in Hindi or Malayalam would need separate `/hi/`, `/ml/` pages with real translated HTML and `hreflang`.

The WhatsApp and email text prepared for the shop is always English, because the shop staff read it, with a "Preferred language" line when the visitor is not using English.

---

## Seasonal decorations

On festival dates the site adds a greeting banner at the bottom of the hero and a small ornament on the corner of each card: fireworks (New Year), a Santa hat (Christmas, with Santa in the banner), a crescent and star (Ramadan, Eid), a pookalam (Onam), or konna flowers (Vishu). Outside those dates nothing is rendered, and the static HTML never contains them.

**Where the dates come from.** `scripts/fetch-festival-dates.mjs` downloads Google's public "Holidays in India" calendar before every build (`npm run build` runs it first) and saves `src/data/festival-dates.json`. The saved file covers years ahead (currently through 2031), so the site keeps working between builds. A visitor's browser cannot call Google's calendar directly (it needs a key and is blocked by CORS), which is why the fetch happens at build time. If Google cannot be reached, the build uses the saved file. To refresh it by hand: `npm run festival-dates`. Rebuilding the site once a year (or when you want the newest dates) is enough.

The visitor's browser then picks the festival from today's date in India time (`src/lib/festivals.ts`), with no network request.

| Festival | Shows (around Google's date) |
|---|---|
| New Year | 31 December to 2 January |
| Christmas | 25 to 30 December |
| Ramadan | From Ramadan start until the day before Eid |
| Eid al-Fitr | One day before to two days after Google's Ramzan Id date |
| Onam | Nine days before Thiruvonam to the day after |
| Vishu | One day either side of Google's Vishu date |

- Google marks some Ramadan and Eid dates "tentative", and Kerala's moon sighting can differ by a day, so those windows are generous.
- If the saved file has nothing for the current period, fixed rules (Christmas, New Year, Vishu) and the browser's Islamic calendar (Ramadan, Eid) take over. Onam has no fallback.
- Preview any festival at any time with `?festival=newYear`, `christmas`, `eid`, `ramadan`, `onam` or `vishu` on the URL.
- Greetings are translated in `festive.*` in each locale file. Window lengths are the `WINDOW` constant in `festivals.ts`.

---

## Contact form (EmailJS)

`src/components/sections/ContactForm.tsx` sends email through EmailJS. The service ID, template ID and public key are currently constants in that file. An EmailJS public key is meant to be public, so protect it in the EmailJS dashboard by restricting allowed domains. The template's "To email" decides the destination address; set it to `sthirathapress@gmail.com`.

---

## Deployment

### Netlify

Build command `npm run build`, publish directory `out`. `netlify.toml` provides the `/aboutUs-details` to `/about` redirect, security headers and long-lived caching for built assets.

The `Content-Security-Policy-Report-Only` header is for testing. After deploying, check the browser console for violations (Google Maps, EmailJS). If none appear, rename the header to `Content-Security-Policy` to enforce it.

### GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds on every push to `main`. `next.config.ts` adds the repository name as `basePath` only when running in GitHub Actions, and `src/lib/asset-path.ts` prefixes image paths. GitHub Pages cannot do server redirects, so the old `/aboutUs-details` URL relies on the page's own redirect there.

---

## Before going live: owner checklist

- Create and verify a **Google Business Profile** (primary category "Print shop"); keep name, address and phone identical everywhere
- Submit `https://www.sthiratha.in/sitemap.xml` in Google Search Console
- Confirm the contact details and opening hours in `constants.ts`
- Review Terms and Privacy Policy (generic drafts, not legal advice) and check the translations with native speakers
- Provide a logo as SVG or a larger file (the current PNG is only 110 x 52 px)
- Replace AI-generated service images with real photos of the shop and its work when available

---

## License

This project is private and built for Sthiratha Press & Digital Printing.
