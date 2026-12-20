import type { MetadataRoute } from "next";
import { absoluteUrl, languageAlternates, locales, routes } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return Object.entries(routes).flatMap(([key, path]) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : key === "rfq" ? 0.9 : 0.8,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
