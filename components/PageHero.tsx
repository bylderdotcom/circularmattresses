import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary, Fact } from "@/content/types";
import type { MediaKey } from "@/lib/media";
import { Figure } from "./Figure";
import { KeyFacts } from "./KeyFacts";

export function Ctas({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={localePath(locale, routes.rfq)} className="btn btn-primary">{dict.common.ctaQuote} <span aria-hidden>→</span></Link>
      <Link href={`${localePath(locale, routes.rfq)}?type=spec-sheet`} className="btn btn-secondary">{dict.common.ctaSpecSheet}</Link>
    </div>
  );
}

export function PageHero({ locale, dict, h1, lead, facts, showCtas = true, media }: {
  locale: Locale; dict: Dictionary; h1: string; lead: string; facts: Fact[]; showCtas?: boolean; media?: MediaKey;
}) {
  return (
    <header className="container-x pt-8 pb-16 md:pt-12 md:pb-24">
      <div className={media ? "grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" : "max-w-4xl"}>
        <div>
          <p className="eyebrow rise">{dict.common.moqBadge}</p>
          <h1 className="display rise rise-2 mt-4 text-4xl sm:text-5xl lg:text-6xl">{h1}</h1>
          <KeyFacts title={dict.common.keyFacts} facts={facts} className="rise rise-3 mt-8" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>
          {showCtas && <div className="mt-8"><Ctas locale={locale} dict={dict} /></div>}
        </div>
        {media && <Figure locale={locale} media={media} aspect="aspect-[4/5]" priority className="rise rise-2 lg:sticky lg:top-24" sizes="(min-width: 1024px) 40vw, 100vw" />}
      </div>
    </header>
  );
}
