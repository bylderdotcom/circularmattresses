import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { landingPath, landingsFor } from "@/lib/landing";

const TITLE: Record<Locale, string> = { en: "For your sector", "de-de": "Für Ihre Branche", "fr-fr": "Pour votre secteur", "nl-nl": "Voor uw sector" };

/** Contextual links to the landing pages of this locale (renders nothing if there are none). */
export function LandingLinks({ locale, exclude }: { locale: Locale; exclude?: string }) {
  const list = landingsFor(locale).filter((l) => l.key !== exclude);
  if (!list.length) return null;
  return (
    <nav aria-label={TITLE[locale]} className="container-x py-8">
      <p className="eyebrow">{TITLE[locale]}</p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {list.map((l) => (
          <li key={l.key}><Link href={localePath(locale, landingPath(l))} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium hover:border-ink">{l.linkLabel} →</Link></li>
        ))}
      </ul>
    </nav>
  );
}
