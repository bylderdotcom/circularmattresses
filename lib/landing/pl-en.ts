import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

/** EN private label landing (group "private-label"). Audience: brands and retailers across Europe and overseas. */
export const plEn: Landing = {
  key: "pl-en",
  group: "private-label",
  locale: "en",
  slug: "private-label-mattress-manufacturer",
  metaTitle: `Private label mattress manufacturing in Europe – MOQ ${PL}`,
  metaDescription: `Private label mattresses made in the Netherlands: steel pocket springs and polyester, 0% PU foam. Published MOQ of ${PL} units; test from ${MOQ} under our label.`,
  breadcrumb: "Private label mattress manufacturing",
  linkLabel: "Private label mattress manufacturing in Europe",
  eyebrow: "Private label manufacturing",
  h1: `Private label mattress manufacturing in Europe, with a published minimum order of ${PL} units`,
  lead: `Most mattress manufacturers only tell you their minimum order after a sales call. Ours is on this page: ${PL} units per order for your own brand, or ${MOQ} units under our Loop label if you want to test first. The construction is a zoned steel pocket-spring core with polyester comfort layers, with no PU foam and no permanent adhesive, made in the Netherlands and shipped across Europe and overseas.`,
  facts: [
    { label: "Own brand", value: `From ${PL} units per order` },
    { label: "Test under Loop label", value: `From ${MOQ} units` },
    { label: "Production lead time", value: `Typically about ${WEEKS} weeks` },
    { label: "Delivery terms", value: "FCA, DAP or CIP (Incoterms® 2020)" },
  ],
  media: "materials",
  sectionMedia: { shipping: "logistics" },
  sections: [
    {
      id: "who",
      h2: "Who we make private label mattresses for",
      bullets: [
        "Direct-to-consumer mattress brands adding a spring-and-polyester line without PU foam",
        "Bedding and furniture retailers building an own-label range",
        "Hotel groups that want their own name on the mattress",
        "Distributors serving markets outside the EU",
      ],
    },
    {
      id: "ladder",
      h2: "A minimum order you can plan around",
      paras: [
        `Start with ${MOQ} units under our Loop label to test comfort, customer response and sell-through. Move to your own brand from ${PL} units per order on the same construction, and scale to programme and framework volumes with call-offs. The full ladder is in the table below.`,
      ],
    },
    {
      id: "custom",
      h2: "What you specify",
      bullets: [
        "Ticking fabric, colour and quilting (polyester-based)",
        "Brand labels, compliance labels, tags and model names",
        "Firmness profiles and pocket-spring zoning",
        "Standard EU, UK and US sizes, plus custom sizes within engineering limits",
        "Packaging printed with your brand",
        "Fire standard per target market, tested per order: EN 597-1 and EN 597-2 (EU), BS 7177 including Crib 5 where the hazard category requires it (UK); others on request",
      ],
    },
    {
      id: "shipping",
      h2: "Made in the Netherlands, shipped worldwide",
      paras: [
        `Every mattress is built in the Netherlands on a robot-guided assembly line, with each layer placed and clicked together the same way every time. Production lead time is typically about ${WEEKS} weeks after order confirmation and varies by season.`,
        "Within Europe we deliver by road, usually DAP, in 1 to 5 days. Overseas orders ship in full containers via Rotterdam or Antwerp, usually CIP; if you have your own forwarder, FCA works too. A certificate of origin is available per order. See [logistics](/logistics/) for transit times and documents.",
      ],
    },
    {
      id: "endoflife",
      h2: "Built to come apart",
      paras: [
        "The layers are not glued. They are joined with reversible click-unclick connections, so at end of life they unclick and separate into steel and polyester. The natural latex build adds a third material; we describe it as 80% circular and 20% recyclable.",
        "Layer-by-layer details are in the [technical specifications](/specifications/); the step-by-step process is on the [private label programme](/private-label/) page.",
      ],
    },
  ],
  tiersAfter: "ladder",
  faq: [
    { q: "What is your minimum order for private label?", a: `${PL} units per order for your own brand, labels and packaging. One order can combine several sizes of the same construction.` },
    { q: "Can we start with a smaller quantity?", a: `Yes. From ${MOQ} units we supply the same build under our Loop label.` },
    { q: "Do you ship outside the EU?", a: "Yes. Overseas orders ship in full containers via Rotterdam or Antwerp, usually on CIP terms, or FCA with your own forwarder." },
    { q: "Which fire standards can you meet?", a: "We test per order to the standard of your market, for example EN 597-1 and EN 597-2 in the EU, or BS 7177 including Crib 5 where the hazard category requires it in the UK." },
    { q: "Will our customers see your brand?", a: "No. The mattresses are supplied unbranded and finished only with your brand." },
  ],
  cta: {
    title: "Talk to us about your own mattress line",
    body: `Send your volume, target market and sizes to [hello@circularmattresses.com](mailto:hello@circularmattresses.com). You will receive a technical spec sheet and a quotation. Private label from ${PL} units.`,
  },
};
