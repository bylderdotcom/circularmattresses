import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

/**
 * EN buyer's guide (group "inkoopgids"): checklist to compare suppliers of recyclable hotel mattresses and private label.
 * No competitors named (comparative advertising, accuracy, de-branding). Our own answers only.
 */
export const guideEn: Landing = {
  key: "guide-en",
  group: "inkoopgids",
  locale: "en",
  slug: "circular-mattress-buyers-guide",
  metaTitle: "Buyer's guide: comparing circular hotel mattress suppliers",
  metaDescription: "Ten questions to compare suppliers of recyclable hotel mattresses and private label mattresses: MOQ, fire testing, disassembly, take-back, lead time and more.",
  breadcrumb: "Circular mattress buyer's guide",
  linkLabel: "Buyer's guide: comparing suppliers",
  eyebrow: "Buyer's guide",
  h1: "How to compare circular mattress suppliers: ten questions to ask before you buy",
  lead: "Plenty of mattresses are called circular, sustainable or recyclable. What that means in practice only becomes clear when you ask the right questions. This guide gives hotel groups, procurement teams and brands considering private label ten questions to send to every supplier, with why each one matters. Our own answer sits next to each, so you have a reference point.",
  facts: [
    { label: "For", value: "Hotels, procurement, brands" },
    { label: "Questions", value: "10, with context" },
    { label: "Our MOQ", value: `${MOQ} units · private label ${PL}` },
    { label: "Our lead time", value: `Typically about ${WEEKS} weeks` },
  ],
  media: "layers",
  sections: [
    {
      id: "how",
      h2: "How to use this guide",
      paras: [
        "Send the questions below to each supplier on your shortlist and ask for written answers with supporting documents. A claim without a document should carry less weight. Then line the answers up against the table at the end.",
        "We do not name other suppliers here. Their answers should come from them.",
      ],
    },
    {
      id: "materials",
      h2: "1–4: What is inside, and does it come apart?",
      bullets: [
        "1. Which materials are in the mattress, layer by layer? Ask for a bill of materials. Fewer different materials make end-of-life processing simpler.",
        "2. Are the layers glued? Permanent adhesive makes separation hard. Ask how layers are joined and how they come apart.",
        "3. Is there PU foam inside? If so, in which layers? Ask per model, not just for the flagship.",
        "4. What exactly does 'circular' or 'recyclable' mean in their claim? Ask what it is based on and whether a document supports it. Generic environmental claims without substantiation are being restricted in the EU.",
      ],
    },
    {
      id: "operations",
      h2: "5–7: Will it work in your operation?",
      bullets: [
        "5. How is fire safety demonstrated? Ask which standard, whether testing is per order, and whether the test report comes with the order documents.",
        "6. How do you keep it clean? Is the ticking removable, and at what temperature can it be washed?",
        "7. Will repeat orders be identical? Ask whether a technical specification is fixed per order.",
      ],
    },
    {
      id: "buying",
      h2: "8–10: Buying, delivery and end of life",
      bullets: [
        "8. What is the minimum order, under the supplier's label and under your own brand? Ask whether it is published up front and whether one order may be split across sizes.",
        "9. What is the lead time, and can delivery be phased? Ask for production time, transit time and delivery terms (Incoterms).",
        "10. What happens at end of life? Ask whether take-back is offered, on what terms, and how it is written into the contract.",
      ],
    },
    {
      id: "our-answers",
      h2: "Our answers to the ten questions",
      table: {
        caption: "Checklist with Circular Mattresses' answers",
        headers: ["Question", "Our answer"],
        rows: [
          ["1. Materials per layer", "Steel pocket springs and polyester; the latex build adds natural latex. Bill of materials per model with every order"],
          ["2. Adhesive", "0% permanent adhesive: layers joined with reversible click-unclick connections"],
          ["3. PU foam", "0% PU foam in the steel and polyester builds; the latex build uses natural latex"],
          ["4. Circularity claim", "'100% circular design' for steel and polyester; '80% circular, 20% recyclable' for latex. Details in the [technical specifications](/specifications/)"],
          ["5. Fire safety", "Tested per order to the standard you specify, e.g. EN 597-1 and EN 597-2, or BS 7177 incl. Crib 5 for the UK; report with the order documents"],
          ["6. Cleaning", "Zip-off top ticking, washable at 60 °C"],
          ["7. Identical repeat orders", "Technical specification fixed per order; robot-guided assembly in the Netherlands"],
          ["8. Minimum order", `${MOQ} units under our Loop label; own brand from ${PL} units. Several sizes per order`],
          ["9. Lead time and delivery", `Typically about ${WEEKS} weeks production; 1–5 days by road in Europe; DAP standard, FCA/CIP on request, phased delivery possible`],
          ["10. End of life", "Layers unclick into steel and polyester; take-back discussed per contract"],
        ],
      },
    },
    {
      id: "more",
      h2: "Read more",
      bullets: [
        "[Hospitality mattresses](/industries/hospitality/)",
        "[Private label mattress manufacturing in Europe](/private-label-mattress-manufacturer/)",
        "[Logistics and delivery terms](/logistics/)",
      ],
    },
  ],
  faq: [
    { q: "Why don't you name other suppliers?", a: "We can only vouch for our own answers. These questions let you compare on the basis of what each supplier confirms in writing." },
    { q: "Which question matters most?", a: "It depends on your situation. For hotels, fire safety and cleaning weigh heavily; for brands, the minimum order; for everyone, what happens at end of life." },
    { q: "What is your minimum order?", a: `${MOQ} units per order under our Loop label and ${PL} units per order under your own brand.` },
    { q: "Can I use this checklist in a tender?", a: "Yes. Feel free to copy the questions into your own request for proposal." },
  ],
  cta: {
    title: "Get our answers in writing",
    body: `Request a technical specification and quotation at [hello@circularmattresses.com](mailto:hello@circularmattresses.com). From ${MOQ} units per order.`,
  },
};
