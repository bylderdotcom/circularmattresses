import { absoluteUrl, hreflang, type Locale } from "@/lib/i18n";
import type { Landing } from "./types";
import { nlZakelijkeMatrassen } from "./nl-zakelijke-matrassen";
import { nlHotelmatrassen } from "./nl-hotelmatrassen";
import { nlVakantiepark } from "./nl-vakantiepark";
import { nlArbeidsmigranten } from "./nl-arbeidsmigranten";
import { plNl } from "./pl-nl";
import { plDe } from "./pl-de";
import { plEn } from "./pl-en";
import { plFr } from "./pl-fr";
import { deObjektmatratzen } from "./de-objektmatratzen";
import { frHotellerie } from "./fr-hotellerie";
import { guideNl } from "./guide-nl";
import { guideEn } from "./guide-en";

/** All landing pages. Order = order in footer/related lists. */
export const LANDINGS: Landing[] = [
  nlZakelijkeMatrassen, nlHotelmatrassen, nlVakantiepark, nlArbeidsmigranten,
  plNl, plDe, plEn, plFr,
  deObjektmatratzen, frHotellerie,
  guideNl, guideEn,
];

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

/**
 * For the locale switcher: bare landing path → target per locale (the group equivalent,
 * or the locale home when that locale has no equivalent). Avoids switcher links to 404s.
 */
export function landingSwitchMap(): Record<string, Partial<Record<Locale, string>>> {
  const map: Record<string, Partial<Record<Locale, string>>> = {};
  for (const l of LANDINGS) {
    const group = l.group ? LANDINGS.filter((x) => x.group === l.group) : [l];
    const targets: Partial<Record<Locale, string>> = {};
    for (const x of group) targets[x.locale] = landingPath(x);
    map[landingPath(l)] = targets;
  }
  return map;
}
