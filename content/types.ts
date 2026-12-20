export type Fact = { label: string; value: string };
export type Faq = { q: string; a: string };
export type Section = { id: string; h2: string; paras?: string[]; bullets?: string[] };

export type PageCopy = {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  facts: Fact[];
  sections: Section[];
  faq: Faq[];
};

export type Option = { value: string; label: string };

export type Dictionary = {
  nav: {
    home: string;
    specifications: string;
    privateLabel: string;
    industries: string;
    hospitality: string;
    retail: string;
    espr: string;
    logistics: string;
    about: string;
    rfq: string;
    menu: string;
    language: string;
  };
  common: {
    skipToContent: string;
    keyFacts: string;
    faqTitle: string;
    ctaQuote: string;
    ctaSpecSheet: string;
    moqBadge: string;
    learnMore: string;
    footerTagline: string;
    footerDisclaimer: string;
    crossSectionTitle: string;
    crossSectionCaption: string;
    crossSectionLayers: { name: string; detail: string }[];
    mattressAlt: string;
    crossSectionAlt: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  comparison: {
    title: string;
    caption: string;
    headers: [string, string, string];
    rows: [string, string, string][];
  };
  tiers: {
    title: string;
    caption: string;
    headers: string[];
    rows: string[][];
    note: string;
  };
  cta: { title: string; body: string };
  industryCards: { title: string; body: string; route: "hospitality" | "retail" | "espr" | "privateLabel" }[];
  industriesTitle: string;
  pages: {
    home: PageCopy;
    specifications: PageCopy;
    privateLabel: PageCopy;
    hospitality: PageCopy;
    retail: PageCopy;
    espr: PageCopy;
    logistics: PageCopy;
    about: PageCopy;
    rfq: PageCopy;
  };
  form: {
    requestType: string;
    requestTypes: Option[];
    company: string;
    name: string;
    email: string;
    emailHint: string;
    country: string;
    industry: string;
    industries: Option[];
    volume: string;
    volumeHint: string;
    volumeError: string;
    market: string;
    markets: Option[];
    fireStandard: string;
    fireStandards: Option[];
    sizes: string;
    sizesPlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    required: string;
    select: string;
  };
};
