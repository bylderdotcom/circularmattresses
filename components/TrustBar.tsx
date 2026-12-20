import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import { COMPANY } from "@/lib/company";

const TEXT: Record<Locale, { short: string; long: string }> = {
  en: { short: "Dutch company · Made in the Netherlands", long: "Dutch company · Made in the Netherlands on a robot-guided assembly line" },
  "de-de": { short: "Niederländisches Unternehmen · Made in NL", long: "Niederländisches Unternehmen · Hergestellt in den Niederlanden auf einer robotergeführten Montagelinie" },
  "fr-fr": { short: "Société néerlandaise · Fabriqué aux Pays-Bas", long: "Société néerlandaise · Fabriqué aux Pays-Bas sur une ligne d’assemblage robotisée" },
  "nl-nl": { short: "Nederlands bedrijf · Gemaakt in Nederland", long: "Nederlands bedrijf · Gemaakt in Nederland op een robotgestuurde assemblagelijn" },
};

function NlFlag() {
  return (
    <svg viewBox="0 0 9 6" width="18" height="12" aria-hidden className="shrink-0 rounded-[2px] ring-1 ring-black/10">
      <rect width="9" height="2" fill="#AE1C28" />
      <rect y="2" width="9" height="2" fill="#FFFFFF" />
      <rect y="4" width="9" height="2" fill="#21468B" />
    </svg>
  );
}

/** Thin top strip on every page: Dutch company + Dutch production, first thing visible on mobile. */
export function TrustBar({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <div className="bg-moss-dark text-cream">
      <Link href={localePath(locale, routes.about)} className="container-x flex h-9 items-center justify-center gap-2 text-[12.5px] font-medium tracking-wide sm:justify-between">
        <span className="flex items-center gap-2">
          <NlFlag />
          <span className="md:hidden">{t.short}</span>
          <span className="hidden md:inline">{t.long}</span>
        </span>
        <span className="hidden text-cream/75 sm:inline">{COMPANY.legalName} · KvK {COMPANY.kvk}</span>
      </Link>
    </div>
  );
}
