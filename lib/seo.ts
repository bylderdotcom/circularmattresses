import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, absoluteUrl, hreflang, languageAlternates, type Locale } from "./i18n";

const ogLocale: Record<Locale, string> = { en: "en_GB", "de-de": "de_DE", "fr-fr": "fr_FR", "nl-nl": "nl_NL" };

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(locale, path);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title,
      description,
      locale: ogLocale[locale],
      images: [{ url: "/images/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
    other: { "content-language": hreflang[locale] },
  };
}
