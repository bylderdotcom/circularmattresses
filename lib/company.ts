import type { Locale } from "./i18n";

/** Legal entity operating the site. Shown in the footer (Dutch law requires the KvK number on the website) and in Organization JSON-LD. */
export const COMPANY = {
  legalName: "Lunesta B.V.",
  kvk: "98367250",
  vatId: "NL868463681B01",
  street: "Bernhardstraat 19",
  postalCode: "3291 BB",
  city: "Strijen",
  countryCode: "NL",
  email: "hello@circularmattresses.com",
  /** WhatsApp only (no voice calls). */
  whatsappDisplay: "+31 6 3911 6037",
  whatsappUrl: "https://wa.me/31639116037",
} as const;

export const COMPANY_TEXT: Record<Locale, { operatedBy: string; country: string; kvk: string; vat: string }> = {
  en: { operatedBy: "CircularMattresses.com is operated by", country: "Netherlands", kvk: "Chamber of Commerce (KvK)", vat: "VAT" },
  "de-de": { operatedBy: "CircularMattresses.com wird betrieben von", country: "Niederlande", kvk: "Handelsregister (KvK)", vat: "USt-IdNr." },
  "fr-fr": { operatedBy: "CircularMattresses.com est exploité par", country: "Pays-Bas", kvk: "Registre du commerce (KvK)", vat: "N° TVA" },
  "nl-nl": { operatedBy: "CircularMattresses.com wordt geëxploiteerd door", country: "Nederland", kvk: "KvK", vat: "Btw" },
};
