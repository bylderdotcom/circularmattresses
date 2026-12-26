import type { Fact, Faq } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import type { MediaKey } from "@/lib/media";

/**
 * A country/segment landing page. Text fields may contain inline links as [label](href);
 * hrefs starting with "/" are internal (already locale-prefixed), others are external sources.
 * Hard numbers (MOQ, lead time, fire standards) come from lib/specs.ts via the page component;
 * range variant counts are never written here (they live in lib/range.ts).
 */
export type LandingSection = {
  id: string;
  h2: string;
  paras?: string[];
  bullets?: string[];
  table?: { caption: string; headers: string[]; rows: string[][] };
};

export type Landing = {
  /** Unique key. */
  key: string;
  /** Pages in the same group are each other's hreflang alternates (e.g. private label NL/DE/EN/FR). */
  group?: string;
  locale: Locale;
  /** Single path segment, in the buyer's language. */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  /** Short label for footer/related links. */
  linkLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  facts: Fact[];
  media?: MediaKey;
  /** Optional images next to specific sections (by section id). */
  sectionMedia?: Partial<Record<string, MediaKey>>;
  sections: LandingSection[];
  /** Show the range table (names/materials from lib/range.ts) after this section id. */
  rangeAfter?: string;
  /** Show the order-tier table (from the locale dictionary) after this section id. */
  tiersAfter?: string;
  faq: Faq[];
  sourcesTitle?: string;
  sources?: { label: string; href: string; note?: string }[];
  /** Updated date shown on the page (YYYY-MM-DD) — regulation pages must show when they were checked. */
  checked?: string;
  checkedLabel?: string;
  cta: { title: string; body: string };
};
