import { absoluteUrl, hreflang, type Locale } from "@/lib/i18n";
import type { Landing } from "./types";
import { nlZakelijkeMatrassen } from "./nl-zakelijke-matrassen";

/** All landing pages. Order = order in footer/related lists. */
export const LANDINGS: Landing[] = [nlZakelijkeMatrassen];

export const landingPath = (l: Landing) => `/${l.slug}/`;

export function landingsFor(locale: Locale): Landing[] {
  return LANDINGS.filter((l) => l.locale === locale);
}

export function findLanding(locale: Locale, slug: string): Landing | undefined {
  return LANDINGS.find((l) => l.locale === locale && l.slug === slug);
}

/** hreflang alternates: only real equivalents in the same group (never all locales). */
export function landingAlternates(l: Landing): Record<string, string> {
  const group = l.group ? LANDINGS.filter((x) => x.group === l.group) : [l];
  const out: Record<string, string> = {};
  for (const x of group) out[hreflang[x.locale]] = absoluteUrl(x.locale, landingPath(x));
  const en = group.find((x) => x.locale === "en");
  if (en) out["x-default"] = absoluteUrl("en", landingPath(en));
  return out;
}
