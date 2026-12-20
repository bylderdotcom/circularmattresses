export const locales = ["en", "de-de", "fr-fr", "nl-nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.circularmattresses.com").replace(/\/$/, "");
export const SITE_NAME = "CircularMattresses.com";

/** BCP 47 tags for <html lang> and hreflang. */
export const hreflang: Record<Locale, string> = {
  en: "en",
  "de-de": "de-DE",
  "fr-fr": "fr-FR",
  "nl-nl": "nl-NL",
};

export const localeLabel: Record<Locale, string> = {
  en: "English",
  "de-de": "Deutsch",
  "fr-fr": "Français",
  "nl-nl": "Nederlands",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Route keys → path (identical slugs in every locale, locale prefix differs). */
export const routes = {
  home: "/",
  specifications: "/specifications/",
  privateLabel: "/private-label/",
  hospitality: "/industries/hospitality/",
  retail: "/industries/retail-brands/",
  espr: "/eu-espr-compliance/",
  logistics: "/logistics/",
  about: "/about/",
  rfq: "/request-quote/",
} as const;
export type RouteKey = keyof typeof routes;

/** Locale-aware relative path, e.g. ("de-de", "/specifications/") → "/de-de/specifications/". */
export function localePath(locale: Locale, path: string): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/** hreflang alternates for a route, including x-default → English. */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[hreflang[l]] = absoluteUrl(l, path);
  out["x-default"] = absoluteUrl(defaultLocale, path);
  return out;
}
