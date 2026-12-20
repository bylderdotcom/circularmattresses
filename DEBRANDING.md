# Image & de-branding policy

Applies to every file in `public/images/mattresses/` and `public/images/cross-sections/`, and to anything rendered on the site.

## 1. Rights first
Only use images the company **owns or holds a written licence for** (own factory/product photography, commissioned renders, or supplier imagery with explicit permission to use it unbranded under our or our buyers' brands).
Removing a logo from a third-party photo does **not** create usage rights and can amount to copyright infringement or misleading presentation of another manufacturer's product. If the rights holder has not agreed in writing, do not publish the image — use the built-in SVG illustrations instead.

## 2. Zero third-party branding
For every approved image, verify that **no third-party mattress brand** appears in:
- [ ] Pixels: logos, woven labels, law labels, zip pullers, embroidery, badges, packaging, tags, watermarks
- [ ] Filenames (use descriptive names, e.g. `circular-mattress-ticking-detail-01.webp`)
- [ ] EXIF / XMP / IPTC metadata (strip with `exiftool -all= file.jpg`)
- [ ] Alt text, captions, JSON-LD, `/llms.txt`, Open Graph images
- [ ] Model names or product-line names of other manufacturers

## 3. Delivery format
- Mattresses: `public/images/mattresses/` — 1600×1200 WebP/AVIF, ≤ 250 KB
- Cross-sections: `public/images/cross-sections/` — 1600×1000, neutral background, layer callouts added in code (localised), not baked into the image
- Always render via `next/image` with explicit width/height and localised alt text from `content/*.ts`

## 4. Sign-off
Each new image needs a two-person check (marketing + compliance) against this list before merge.

## 5. AI-generated mood images (`public/images/mood/`)
Generated for this site, without third-party brands, logos or text. Images that depict the product construction or production (`layers.jpg`, `factory.jpg`) are marked `illustration: true` in `lib/media.ts` and carry a visible "Illustration" caption, so they are never presented as photos of actual production. Replace them with real photography of your own production when available.
