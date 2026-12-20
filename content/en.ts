import type { Dictionary } from "./types";
import { LOGISTICS, LOGISTICS_NAV } from "./logistics";
import { ABOUT, ABOUT_NAV } from "./about";

const en: Dictionary = {
  nav: {
    home: "Home",
    specifications: "Specifications",
    privateLabel: "Private Label",
    industries: "Industries",
    hospitality: "Hospitality",
    retail: "Retail Brands",
    espr: "EU ESPR & DPP",
    logistics: LOGISTICS_NAV["en"],
    about: ABOUT_NAV["en"],
    rfq: "Request Quote",
    menu: "Menu",
    language: "Language",
  },
  common: {
    skipToContent: "Skip to content",
    keyFacts: "Key facts",
    faqTitle: "Buyer & compliance FAQ",
    ctaQuote: "Request bulk quote",
    ctaSpecSheet: "Technical spec sheet",
    moqBadge: "From 20 units · private label from 500",
    learnMore: "Learn more",
    footerTagline:
      "Private label and OEM supply of circular mattresses: steel-and-polyester builds plus a natural latex build. B2B only: from 20 units under our Loop label, private label from 500 units. Made in the Netherlands.",
    footerDisclaimer:
      "Specifications are indicative and confirmed per order in the technical specification and quotation. Fire-standard compliance is tested against the standard specified for each order.",
    crossSectionTitle: "Cross-section anatomy",
    crossSectionCaption:
      "Schematic cross-section of the circular build. Layer count, spring zoning and heights are configured per private label specification.",
    crossSectionLayers: [
      { name: "Removable ticking", detail: "Polyester knit cover with zip; washable top-ticking options; your fabric and label." },
      { name: "Polyester comfort layer", detail: "Polyester fibre / 3D-knit comfort layer. No PU foam." },
      { name: "Click-unclick connection", detail: "Reversible mechanical connections replace permanent glue between layers." },
      { name: "Steel pocket-spring core", detail: "Individually pocketed steel springs, zonable for firmness and support." },
      { name: "Polyester base & border", detail: "Polyester base layer and border; separable into the polyester stream." },
    ],
    mattressAlt: "Unbranded circular private label mattress, steel pocket-spring and polyester construction",
    crossSectionAlt:
      "Cross-section diagram of a circular mattress: removable polyester ticking, polyester comfort layer, click-unclick connection layer, steel pocket-spring core, polyester base",
    notFoundTitle: "Page not found",
    notFoundBody: "The page you requested does not exist. Use the navigation or request a bulk quote.",
  },
  comparison: {
    title: "Circular steel & polyester vs. conventional glued PU foam",
    caption: "Construction comparison: circular steel-and-polyester mattress vs. a conventional glued PU-foam mattress",
    headers: ["Criterion", "Circular steel & polyester", "Conventional glued PU foam"],
    rows: [
      ["Core materials", "Steel pocket springs + polyester layers", "Polyurethane foam, often with mixed textiles and springs"],
      ["PU foam content", "0%", "Primary comfort and/or core material"],
      ["Permanent adhesive", "0% — reversible click-unclick bonding", "Layers typically glued together"],
      ["Disassembly at end of life", "Layers unclick; steel and polyester separate cleanly", "Glued layers are hard to separate; often shredded"],
      ["End-of-life route", "Designed for closed-loop mattress-to-mattress recycling", "Commonly incineration, landfill or downcycling"],
      ["Airflow", "Open spring core and 3D-knit polyester allow through-ventilation", "Closed foam structures limit air exchange"],
      ["Hygiene / service", "Removable ticking; washable top-ticking options", "Often fixed covers"],
      ["Material data for DPP", "Short bill of materials, mono-material layers", "Complex, multi-material compositions"],
      ["Production", "Robotic assembly in the Netherlands (EU)", "Varies by manufacturer and country of origin"],
    ],
  },
  tiers: {
    title: "Order tiers",
    caption: "Order tiers by volume: our Loop label and private label",
    headers: ["", "Loop label", "Launch", "Programme", "Framework"],
    rows: [
      ["Volume", "20–499 units", "500–4,999 units", "5,000–19,999 units", "20,000+ units / year (call-offs)"],
      ["Brand labels, tags & packaging print", "Our Loop label (no own branding)", "Included", "Included", "Included"],
      ["Ticking fabric", "Standard Loop ticking", "Curated range, your colour & label", "Custom fabric selection", "Fully custom / co-developed"],
      ["Firmness & zoning", "Standard X/Y/I profiles × soft, medium, firm", "Standard comfort profiles", "Custom zoning per model", "Multi-model range engineering"],
      ["Dimensions", "Standard sizes", "Standard regional sizes", "Standard + custom sizes", "Any size within engineering limits"],
      ["Fire standard testing", "On request per order", "One standard per order", "Multiple markets", "Multi-market programme"],
      ["Material & DPP data pack", "Bill of materials", "Bill of materials", "BoM + recycling instructions", "BoM + structured DPP-ready data"],
    ],
    note: "Tier scope is indicative. Final scope, lead time and pricing are confirmed in your quotation. Below 500 units the mattresses carry our Loop label; your own branding starts at 500 units.",
  },
  cta: {
    title: "Ready to specify your circular private label range?",
    body: "Send your volume, target market and fire standard. We respond with a technical specification and bulk quotation. From 20 units under our Loop label; private label from 500 units.",
  },
  industriesTitle: "Who we supply",
  industryCards: [
    { title: "Hospitality & contract", body: "Hotel groups and contract buyers replacing mattresses at scale with a recoverable, serviceable product.", route: "hospitality" },
    { title: "Retail & bedding brands", body: "Brands launching a circular mattress line under their own label without developing the architecture in-house.", route: "retail" },
    { title: "Institutional & cruise", body: "Student housing, healthcare-adjacent housing and cruise fleets with high-volume, high-turnover bedding needs.", route: "privateLabel" },
    { title: "Sustainability & compliance", body: "Teams preparing product data and design choices ahead of EU ESPR and the Digital Product Passport.", route: "espr" },
  ],
  pages: {
    home: {
      metaTitle: "Circular B2B Mattresses from 20 Units · Private Label from 500 | CircularMattresses.com",
      metaDescription:
        "B2B private label & OEM circular mattresses: steel pocket springs + polyester, 0% PU foam, 0% permanent glue, click-unclick bonding. ESPR & DPP-ready. From 20 units; private label from 500.",
      breadcrumb: "Home",
      h1: "Circular private label mattresses for bulk buyers",
      lead:
        "A circular range on a zoned steel pocket-spring core: two builds in steel and polyester only, with no PU foam and no permanent glue, plus a natural latex build. Layers click together and unclick at end of life. Available under our Loop label from 20 units, or under your own brand from 500 units.",
      facts: [
        { label: "Minimum order", value: "20 units (private label 500)" },
        { label: "Materials", value: "Steel + polyester (latex build optional)" },
        { label: "PU foam / permanent glue", value: "0% / 0%" },
        { label: "Bonding", value: "Reversible click-unclick" },
        { label: "Model", value: "B2B private label / OEM only" },
        { label: "Regulatory focus", value: "EU ESPR & Digital Product Passport" },
        { label: "Production", value: "Netherlands (EU), robotic assembly" },
      ],
      sections: [
        {
          id: "architecture",
          h2: "A mattress architecture designed to be taken apart",
          paras: [
            "Conventional mattresses bond foam, textiles and springs with adhesive, which makes clean separation impractical. The circular architecture uses only two material families — steel and polyester — joined by reversible mechanical connections.",
            "At end of life the layers unclick. Steel springs go to steel recycling; polyester layers form a clean stream intended to return as feedstock for new mattress components.",
          ],
        },
        {
          id: "private-label",
          h2: "Your brand, our circular build",
          paras: [
            "We supply the proven circular construction unbranded and configure it to your specification: ticking fabric, labels, firmness zoning, dimensions, packaging and regional fire standard.",
          ],
          bullets: [
            "B2B only — no consumer sales",
            "From 20 units per order under our Loop label; private label from 500 units",
            "Technical specification and material data supplied per order",
          ],
        },
        {
          id: "production",
          h2: "Made in the Netherlands on a robotic assembly line",
          paras: [
            "Every mattress is produced in the Netherlands on an automated, robot-guided assembly line. Each unit follows the same programmed build sequence, so every unit in an order is assembled to the same specification.",
          ],
          bullets: [
            "Repeatable build: identical layer sequence and click connections on every unit",
            "Consistent dimensions and firmness within the tolerances stated in your technical specification",
            "EU production: certificate of origin on request and a short supply route to European markets",
          ],
        },
      ],
      faq: [
        { q: "What is the minimum order quantity?", a: "20 units per order under our Loop label. Private label (your brand, labels and packaging) starts at 500 units per order. We do not sell to consumers." },
        { q: "Does the mattress contain any PU foam or glue?", a: "The two steel-and-polyester builds contain 0% polyurethane foam and 0% permanent adhesive; their layers are joined with reversible click-unclick connections. The latex build adds a natural latex comfort layer; its full composition is listed in the technical spec sheet." },
        { q: "What materials is the mattress made of?", a: "Steel pocket springs with polyester comfort, 3D-knit, base and ticking layers. The latex build adds a natural latex comfort layer." },
        { q: "Can the mattress carry our own brand?", a: "Yes. The product is supplied unbranded and finished with your labels, ticking, packaging and model names." },
        { q: "Is the product prepared for the EU ESPR and Digital Product Passport?", a: "The design anticipates ESPR priorities: a short bill of materials, no permanent bonding and separable mono-material layers. Each order includes material data that can feed a DPP. Final ESPR requirements for mattresses depend on the future delegated act." },
        { q: "Where are the mattresses produced?", a: "In the Netherlands, on an automated, robot-guided assembly line. A certificate of origin is available on request." },
      ],
    },
    specifications: {
      metaTitle: "Technical Specifications & Cross-Section — Circular Steel & Polyester Mattress",
      metaDescription:
        "Cross-section and specifications of the circular mattress: steel pocket-spring core, polyester layers, click-unclick reversible bonding, 0% PU foam, 0% permanent glue, removable ticking.",
      breadcrumb: "Specifications",
      h1: "Technical specifications & cross-section",
      lead:
        "Layer-by-layer breakdown of the circular steel-and-polyester construction. All dimensional and comfort parameters are configured per private label order and confirmed in the technical specification sheet.",
      facts: [
        { label: "Core", value: "Steel pocket springs, zonable" },
        { label: "Comfort & ticking", value: "Polyester fibre, 3D-knit, knit ticking" },
        { label: "PU foam", value: "0%" },
        { label: "Permanent adhesive", value: "0%" },
        { label: "Layer connection", value: "Reversible click-unclick" },
        { label: "Fire standards (per order)", value: "EN 597-1/-2, BS 7177, others on request" },
        { label: "Production", value: "Netherlands, robotic assembly" },
      ],
      sections: [
        {
          id: "steel",
          h2: "Steel pocket-spring core",
          paras: [
            "Individually pocketed steel springs provide point-elastic support. Zoning (e.g. shoulder, lumbar and leg zones), spring count and core height are specified per model.",
          ],
        },
        {
          id: "polyester",
          h2: "Polyester comfort and textile layers",
          paras: [
            "Comfort is built from polyester fibre and 3D-knit spacer layers instead of foam. Keeping the textile layers in the polyester family avoids mixed-fibre streams at end of life.",
          ],
        },
        {
          id: "bonding",
          h2: "Click-unclick reversible bonding",
          paras: [
            "Layers are connected mechanically, not glued. The connections hold the build together in use and release for disassembly, repair or recycling.",
          ],
        },
        {
          id: "ventilation",
          h2: "Ventilation and hygiene",
          bullets: [
            "Open spring core allows air to move through the mattress",
            "3D-knit polyester layers are open-structured, unlike closed foam",
            "Removable zip-off ticking; washable top-ticking options for contract use",
          ],
        },
        {
          id: "production",
          h2: "Production & consistency",
          bullets: [
            "Produced in the Netherlands (EU)",
            "Automated, robot-guided assembly line",
            "Same programmed build sequence for every unit in an order",
            "Tolerances for dimensions and firmness are fixed per order in the technical specification",
          ],
        },
      ],
      faq: [
        { q: "Which mattress sizes are available?", a: "Standard EU, UK and US sizes, plus custom dimensions within engineering limits. Sizes are fixed per order in the specification sheet." },
        { q: "How is firmness configured?", a: "Through spring gauge, spring zoning and the polyester comfort build. Firmness profiles are agreed per model and sampled before bulk production." },
        { q: "Which fire standards can be met?", a: "The build is specified and tested per order against the required standard, e.g. EN 597-1 and EN 597-2 (EU), BS 7177 including Crib 5 where the hazard category requires it (UK). Other standards on request." },
        { q: "Is the ticking removable and washable?", a: "The ticking is removable via zip. Washable top-ticking options are available for hospitality and institutional use." },
        { q: "Do you provide a technical specification sheet?", a: "Yes. Request it by email at hello@circularmattresses.com; it lists layer build, materials, dimensions and test standards for your configuration." },
      ],
    },
    privateLabel: {
      metaTitle: "Private Label Circular Mattresses — OEM Programme, MOQ 500 Units",
      metaDescription:
        "How our private label mattress programme works: custom ticking, labels, firmness zones, sizes, packaging and fire standards on a circular steel & polyester build. MOQ 500.",
      breadcrumb: "Private Label",
      h1: "Private label programme (MOQ 500+)",
      lead:
        "Launch a circular mattress range under your own brand without developing the construction in-house. You define the brand, market and comfort; we engineer and produce the circular build.",
      facts: [
        { label: "Minimum order", value: "500 units per order" },
        { label: "Customisable", value: "Ticking, labels, zones, sizes, packaging" },
        { label: "Fire standard", value: "Per target market" },
        { label: "Data supplied", value: "Bill of materials & recycling instructions" },
      ],
      sections: [
        {
          id: "process",
          h2: "How the programme works",
          bullets: [
            "1. RFQ — volume, market, fire standard, sizes and target comfort",
            "2. Technical specification and quotation",
            "3. Prototype samples with your ticking and labels",
            "4. Approval and fire-standard testing for your market",
            "5. Bulk production and delivery in agreed call-offs",
          ],
        },
        {
          id: "custom",
          h2: "What you can customise",
          bullets: [
            "Ticking fabric, colour and quilting pattern (polyester-based)",
            "Brand labels, law labels, tags and model names",
            "Firmness profiles and spring zoning",
            "Dimensions and heights per region",
            "Packaging: flat or roll-packed where the build allows, printed with your brand",
            "Regional fire standard per market",
          ],
        },
      ],
      faq: [
        { q: "Can we start with fewer than 500 units?", a: "Yes. From 20 units you can order the same build under our Loop label, for example to test a market or furnish a pilot location. Your own brand, labels and packaging start at 500 units per order." },
        { q: "Can the 500-unit MOQ be split across sizes?", a: "Yes, an order can combine sizes within one construction. Split rules are confirmed in the quotation." },
        { q: "Will our customers see your brand?", a: "No. The product is supplied fully unbranded and finished with your brand only." },
        { q: "Do we own the model names and designs?", a: "Your brand assets, names and ticking designs remain yours. The underlying circular construction is supplied under the supply agreement." },
        { q: "Can we order samples before committing?", a: "Yes. Prototype samples in your configuration are part of the programme before bulk production." },
        { q: "Can our packaging state “Made in the Netherlands”?", a: "The mattresses are manufactured in the Netherlands, and a certificate of origin is available per order. Check the origin-marking rules of your sales markets before printing." },
      ],
    },
    hospitality: {
      metaTitle: "Circular Hotel Mattresses — Hospitality & Contract Bulk Supply",
      metaDescription:
        "Bulk circular mattresses for hotel groups and contract buyers: steel & polyester, 0% PU foam, removable washable ticking, contract fire standards, from 20 units.",
      breadcrumb: "Hospitality",
      h1: "Hospitality & contract bulk supply",
      lead:
        "Circular mattresses for hotel groups, serviced apartments and contract fit-outs: serviceable in use, separable at end of life, and specified to contract fire standards.",
      facts: [
        { label: "Minimum order", value: "20 units (private label 500)" },
        { label: "Contract fire standards", value: "EN 597-1/-2, BS 7177 (per order)" },
        { label: "Ticking", value: "Removable; washable top-ticking options" },
        { label: "End of life", value: "Unclick → steel + polyester streams" },
      ],
      sections: [
        {
          id: "why",
          h2: "Why hotel procurement chooses circular",
          bullets: [
            "Replacement cycles become recoverable material instead of bulky waste",
            "Removable ticking supports hygiene routines and extends service life",
            "Material data supports Scope 3 reporting and ESG disclosures",
            "One specification can be rolled out across properties and markets",
          ],
        },
        {
          id: "rollout",
          h2: "Rollouts across properties",
          paras: [
            "Framework agreements allow phased call-offs per property or renovation wave, with a fixed specification and consistent guest experience across the portfolio.",
          ],
        },
      ],
      faq: [
        { q: "Can you supply in phases for a renovation programme?", a: "Yes. Framework orders support scheduled call-offs; the minimum (20 units, or 500 units for private label) applies per order or framework, as agreed in the quotation." },
        { q: "Which fire standard applies to hotels?", a: "It depends on the country. In the UK, BS 7177 with the hazard category set by the venue; in the EU commonly EN 597-1/-2 plus national rules. We test to the standard you specify." },
        { q: "Is the mattress compatible with our existing bed bases?", a: "Dimensions and heights are configured per order to fit your bases and toppers." },
        { q: "What happens to mattresses at end of life?", a: "They are designed to be unclicked and separated into steel and polyester. End-of-life take-back logistics can be discussed per contract." },
      ],
    },
    retail: {
      metaTitle: "Private Label Circular Mattress Line for Retail & Bedding Brands",
      metaDescription:
        "Launch a circular mattress line under your own brand: steel & polyester, 0% PU foam, 0% permanent glue, click-unclick bonding. Private label from 500 units, ESPR & DPP-ready data.",
      breadcrumb: "Retail Brands",
      h1: "Retail & bedding brands launching circular lines",
      lead:
        "Add a credible circular mattress to your range with a construction that is verifiable by material composition — steel and polyester, no foam, no permanent glue — and a data pack to back your product claims.",
      facts: [
        { label: "Minimum order", value: "20 units (private label 500)" },
        { label: "Brand", value: "Yours only (fully unbranded supply)" },
        { label: "Claim support", value: "Bill of materials per model" },
        { label: "Range", value: "Single model to multi-model lines" },
        { label: "Origin", value: "Made in the Netherlands" },
      ],
      sections: [
        {
          id: "claims",
          h2: "Product claims you can substantiate",
          paras: [
            "EU rules on green claims are tightening. Claims such as \"0% PU foam\" and \"no permanent glue\" are verifiable from the bill of materials, which we supply per model. Recyclability claims should reference the actual recycling route available in your sales markets.",
          ],
        },
        {
          id: "range",
          h2: "Build a range, not a single SKU",
          bullets: [
            "Comfort tiers through spring zoning and polyester comfort builds",
            "Ticking and quilting variations per tier",
            "Market-specific sizes and fire standards from one construction",
          ],
        },
      ],
      faq: [
        { q: "Can we sell the mattress online direct-to-consumer under our brand?", a: "Yes, your brand can sell to consumers. We supply you in bulk only (B2B, private label from 500 units)." },
        { q: "Can the mattress be roll-packed for e-commerce?", a: "Packaging format depends on the final build and is confirmed in the technical specification." },
        { q: "What documentation do we receive for marketing claims?", a: "A bill of materials per model and, per tier, recycling instructions and structured data suitable for a Digital Product Passport." },
        { q: "Can we create several comfort levels?", a: "Yes. Firmness tiers are created through spring zoning and the polyester comfort layer build." },
      ],
    },
    espr: {
      metaTitle: "EU ESPR & Digital Product Passport for Mattresses — Readiness Guide",
      metaDescription:
        "What the EU Ecodesign for Sustainable Products Regulation (ESPR) and Digital Product Passport mean for mattress buyers, and how a steel & polyester circular build prepares for them.",
      breadcrumb: "EU ESPR & DPP",
      h1: "EU ESPR & Digital Product Passport readiness for mattresses",
      lead:
        "The EU Ecodesign for Sustainable Products Regulation (ESPR) will set product-specific requirements for durability, recyclability and information. Mattresses are on the Commission's priority list. This guide summarises what buyers should prepare for.",
      facts: [
        { label: "Regulation", value: "ESPR — Regulation (EU) 2024/1781" },
        { label: "In force since", value: "18 July 2024" },
        { label: "Mattresses", value: "Priority product in the 2025–2030 working plan" },
        { label: "Indicative application", value: "Around 2030/2031 (depends on delegated act)" },
        { label: "Digital Product Passport", value: "Required where the delegated act specifies it" },
      ],
      sections: [
        {
          id: "what",
          h2: "What ESPR is",
          paras: [
            "ESPR is a framework regulation. It applies to a product group once the Commission adopts a delegated act with requirements for that group. Such requirements can cover durability, reparability, recycled content, recyclability, presence of substances of concern and product information via a Digital Product Passport.",
          ],
        },
        {
          id: "timeline",
          h2: "Timeline context",
          bullets: [
            "July 2024 — ESPR enters into force",
            "April 2025 — first ESPR working plan (2025–2030) names mattresses among priority products",
            "Next — preparatory study and delegated act for mattresses",
            "Around 2030/2031 — indicative application of mattress requirements (the delegated act sets the actual date, generally at least 18 months after adoption)",
          ],
        },
        {
          id: "dpp",
          h2: "Digital Product Passport: what data to have ready",
          bullets: [
            "Unique product identifier per model or batch",
            "Material composition / bill of materials",
            "Information on substances of concern",
            "Disassembly and end-of-life instructions",
            "Compliance documentation (e.g. fire tests)",
          ],
        },
        {
          id: "design",
          h2: "How the circular build prepares you",
          paras: [
            "Design choices made now determine compliance cost later. A two-material construction without permanent bonding simplifies disassembly instructions, recyclability assessment and DPP data. It cannot pre-empt requirements that are not yet adopted, but it removes the hardest problems: glued multi-material composites and PU foam.",
          ],
        },
      ],
      faq: [
        { q: "Do ESPR mattress requirements apply today?", a: "No. ESPR is in force, but mattress-specific requirements apply only after a delegated act for mattresses is adopted and its application date is reached." },
        { q: "When will the Digital Product Passport be mandatory for mattresses?", a: "When the mattress delegated act requires it and applies. Industry planning commonly assumes around 2030/2031; the legal date will be set in the act." },
        { q: "Does ESPR apply to products sold B2B?", a: "ESPR applies to products placed on the EU market, including those sold business-to-business." },
        { q: "Will a circular construction guarantee ESPR compliance?", a: "No construction can guarantee compliance with requirements that are not yet published. The circular build is designed to align with the documented ESPR priorities: recyclability, absence of hard-to-separate composites and transparent material data." },
      ],
    },
    logistics: LOGISTICS["en"],
    about: ABOUT["en"],
    rfq: {
      metaTitle: "Request a Bulk Quote — Circular Mattresses (From 20 Units)",
      metaDescription:
        "Request a bulk quotation or technical specification sheet for circular private label mattresses. B2B only, from 20 units; private label from 500 units.",
      breadcrumb: "Request Quote",
      h1: "Request a bulk quote or technical spec sheet",
      lead:
        "Tell us your volume, target market and fire standard. We reply with a technical specification and quotation. B2B only — from 20 units under our Loop label, private label from 500 units.",
      facts: [
        { label: "Minimum order", value: "20 units (private label 500)" },
        { label: "Who can apply", value: "Businesses only" },
        { label: "You receive", value: "Spec sheet + quotation" },
      ],
      sections: [],
      faq: [
        { q: "Can we order fewer than 500 units?", a: "Yes, from 20 units per order. Below 500 units the mattresses carry our Loop label; private label with your own branding starts at 500 units." },
        { q: "What information speeds up the quote?", a: "Volume per size, target market(s), required fire standard, comfort profile and packaging preference." },
      ],
    },
  },
  form: {
    requestType: "I would like",
    requestTypes: [
      { value: "quote", label: "A bulk quotation" },
      { value: "spec-sheet", label: "A technical spec sheet" },
    ],
    company: "Company name",
    name: "Your name",
    email: "Work email",
    emailHint: "Please use your company email address.",
    country: "Country",
    industry: "Industry vertical",
    industries: [
      { value: "hospitality", label: "Hospitality / hotel group" },
      { value: "retail", label: "Retail / bedding brand" },
      { value: "institutional", label: "Institutional / student housing" },
      { value: "cruise", label: "Cruise / marine" },
      { value: "distributor", label: "Distributor / wholesaler" },
      { value: "other", label: "Other" },
    ],
    volume: "Estimated order volume (units)",
    volumeHint: "Minimum 20 units (our Loop label). Private label from 500 units.",
    volumeError: "Minimum order quantity is 20 units.",
    market: "Target market",
    markets: [
      { value: "eu", label: "European Union" },
      { value: "uk", label: "United Kingdom" },
      { value: "north-america", label: "North America" },
      { value: "middle-east", label: "Middle East" },
      { value: "apac", label: "Asia-Pacific" },
      { value: "other", label: "Other / multiple" },
    ],
    fireStandard: "Fire standard",
    fireStandards: [
      { value: "en-597", label: "EN 597-1 / EN 597-2" },
      { value: "bs-7177", label: "BS 7177 (incl. Crib 5 where required)" },
      { value: "other", label: "Other (specify in notes)" },
      { value: "unknown", label: "Not yet determined" },
    ],
    sizes: "Sizes",
    sizesPlaceholder: "e.g. 90×200 cm: 1,200 units; 160×200 cm: 800 units",
    notes: "Notes",
    notesPlaceholder: "Comfort profile, packaging, timeline, framework call-offs…",
    consent: "I agree that my details are used to respond to this request.",
    submit: "Send request",
    sending: "Sending…",
    success: "Thank you. Your request has been received; we will reply by email.",
    error: "Something went wrong. Please check the fields and try again.",
    required: "required",
    select: "Select…",
  },
};

export default en;
