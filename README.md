# CircularMattresses.com — B2B private label web app

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · ready for Vercel.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
RFQs are e-mailed via SMTP once `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `RFQ_TO` are set (see `.env.example`); Reply-To is the buyer. `RFQ_WEBHOOK_URL` optionally forwards them as JSON too. Every RFQ is also written to the server log.

## Structure
```
proxy.ts                     English at "/", /de-de /fr-fr /nl-nl as subfolders (rewrite → app/[locale]); /en/* 308 → /
app/[locale]/layout.tsx      <html lang>, header/footer, Organization JSON-LD
app/[locale]/page.tsx                         /
app/[locale]/specifications/page.tsx          /specifications/
app/[locale]/private-label/page.tsx           /private-label/
app/[locale]/industries/hospitality/page.tsx  /industries/hospitality/
app/[locale]/industries/retail-brands/page.tsx
app/[locale]/eu-espr-compliance/page.tsx
app/[locale]/request-quote/page.tsx           RFQ form (static page, client form)
app/api/rfq/route.ts         server validation (MOQ ≥ 2,000, enums, honeypot) → webhook
app/sitemap.ts, robots.ts    sitemap with hreflang alternates
content/{en,de-de,fr-fr,nl-nl}.ts   all copy, typed by content/types.ts
lib/i18n.ts                  locales, paths, hreflang/canonical helpers
lib/seo.ts                   per-page Metadata (canonical, hreflang, OG)
lib/jsonld.tsx               Organization, Product, OfferCatalog, FAQPage, BreadcrumbList
lib/specs.ts                 single source of truth for hard facts (MOQ etc.)
components/                  PageHero (Key Facts under H1), Tables, CrossSection (SVG), FaqList, RfqForm…
public/llms.txt              GEO fact sheet for AI answer engines
public/images/{mattresses,cross-sections}/   asset slots — see DEBRANDING.md
```

## Every core page
1. H1 → **Key Facts** `<dl>` block directly below it
2. Semantic `<table>`s: circular vs. glued PU foam; private label tiers
3. FAQ section mirrored in `FAQPage` JSON-LD

## Editing rules
- Change a hard fact → edit `lib/specs.ts`, all four `content/*.ts` files **and** `public/llms.txt`.
- Images: follow `DEBRANDING.md` (rights + zero third-party branding) before adding any file.
