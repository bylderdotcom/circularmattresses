import { SITE_NAME, SITE_URL, absoluteUrl, hreflang, routes, type Locale } from "./i18n";
import { SPECS } from "./specs";
import { COMPANY } from "./company";
import type { Faq } from "@/content/types";

type Thing = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const PRODUCT_ID = `${SITE_URL}/#circular-mattress`;

/** Renders one JSON-LD <script>. `<` is escaped so content can never break out of the tag. */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationLd(locale: Locale, description: string): Thing {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: COMPANY.legalName,
    url: SITE_URL,
    description,
    vatID: COMPANY.vatId,
    identifier: { "@type": "PropertyValue", propertyID: "KvK (Netherlands Chamber of Commerce)", value: COMPANY.kvk },
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.street,
      postalCode: COMPANY.postalCode,
      addressLocality: COMPANY.city,
      addressCountry: COMPANY.countryCode,
    },
    areaServed: ["EU", "GB", "Worldwide"],
    knowsAbout: [
      "Private label mattresses",
      "OEM mattress manufacturing",
      "Circular mattresses",
      "Pocket-spring mattresses",
      "EU Ecodesign for Sustainable Products Regulation",
      "Digital Product Passport",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: absoluteUrl(locale, routes.rfq),
      email: COMPANY.email,
      availableLanguage: ["English", "German", "French", "Dutch"],
    },
    hasOfferCatalog: { "@id": `${SITE_URL}/#private-label-catalog` },
  };
}

/** Unbranded product entity. Deliberately no `brand`: the buyer's brand is applied per order. */
export function productLd(locale: Locale, name: string, description: string): Thing {
  const prop = (n: string, v: string | number, unitText?: string) => ({
    "@type": "PropertyValue",
    name: n,
    value: v,
    ...(unitText ? { unitText } : {}),
  });
  return {
    "@type": "Product",
    "@id": PRODUCT_ID,
    name,
    description,
    category: "Mattresses > Pocket-spring mattresses > Private label / OEM",
    material: ["Steel", "Polyester"],
    image: `${SITE_URL}/images/mattresses/circular-mattress-placeholder.svg`,
    manufacturer: { "@id": ORG_ID },
    countryOfOrigin: { "@type": "Country", name: "Netherlands", identifier: "NL" },
    countryOfAssembly: "NL",
    inLanguage: hreflang[locale],
    additionalProperty: [
      prop("Minimum order quantity (our Loop label)", SPECS.moq, "units"),
      prop("Minimum order quantity (private label)", SPECS.privateLabelMoq, "units"),
      prop("Polyurethane foam content", SPECS.puFoamPercent, "percent"),
      prop("Permanent adhesive content", SPECS.permanentAdhesivePercent, "percent"),
      prop("Layer bonding", SPECS.bonding),
      prop("Production", SPECS.production),
      prop("Core", "Steel pocket springs"),
      prop("Comfort and ticking layers", "Polyester"),
      prop("End of life", "Designed for disassembly and closed-loop mattress-to-mattress recycling"),
      prop("Fire standards (tested per order)", SPECS.fireStandards.join("; ")),
      prop("Regulatory readiness", SPECS.regulation),
    ],
    offers: {
      "@type": "Offer",
      url: absoluteUrl(locale, routes.rfq),
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      eligibleCustomerType: "http://purl.org/goodrelations/v1#Business",
      eligibleQuantity: { "@type": "QuantitativeValue", minValue: SPECS.moq, unitCode: "C62", unitText: "units" },
      availability: "https://schema.org/PreOrder",
      seller: { "@id": ORG_ID },
    },
  };
}

export function offerCatalogLd(locale: Locale, name: string, tiers: { name: string; description: string; minValue: number; maxValue?: number }[]): Thing {
  return {
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/#private-label-catalog`,
    name,
    url: absoluteUrl(locale, routes.privateLabel),
    itemListElement: tiers.map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.description,
      itemOffered: { "@id": PRODUCT_ID },
      eligibleCustomerType: "http://purl.org/goodrelations/v1#Business",
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: t.minValue,
        ...(t.maxValue ? { maxValue: t.maxValue } : {}),
        unitCode: "C62",
      },
      seller: { "@id": ORG_ID },
    })),
  };
}

export function faqLd(items: Faq[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(locale: Locale, trail: { name: string; path: string }[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absoluteUrl(locale, t.path),
    })),
  };
}

/** Private label tiers expressed as data for the OfferCatalog. Keep aligned with the tiers table copy. */
export const TIER_RANGES = [
  { key: "loop", minValue: 20, maxValue: 499 },
  { key: "launch", minValue: 500, maxValue: 4999 },
  { key: "programme", minValue: 5000, maxValue: 19999 },
  { key: "framework", minValue: 20000 },
] as const;
