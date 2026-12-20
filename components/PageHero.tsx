import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { ReactNode } from "react";
import type { Dictionary, Fact } from "@/content/types";

export function PageHero({ locale, dict, h1, lead, facts, showCtas = true, aside }: {
  locale: Locale; dict: Dictionary; h1: string; lead: string; facts: Fact[]; showCtas?: boolean; aside?: ReactNode;
}) {
  return (
    <header className={`container-x pt-8 pb-10 ${aside ? "grid items-center gap-10 lg:grid-cols-[3fr_2fr]" : ""}`}>
      <div>
      <p className="mb-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold uppercase tracking-wide text-moss-dark">
        {dict.common.moqBadge}
      </p>
      <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{h1}</h1>
      {/* Key Facts block directly below the H1 (GEO: extractable spec summary) */}
      <section aria-labelledby="key-facts" className="mt-6 rounded-xl border border-line bg-paper p-5">
        <h2 id="key-facts" className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">{dict.common.keyFacts}</h2>
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="border-l-2 border-moss pl-3">
              <dt className="text-xs text-muted">{f.label}</dt>
              <dd className="font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="mt-6 max-w-3xl text-lg text-muted">{lead}</p>
      {showCtas && (
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={localePath(locale, routes.rfq)} className="btn btn-primary">{dict.common.ctaQuote}</Link>
          <Link href={`${localePath(locale, routes.rfq)}?type=spec-sheet`} className="btn btn-secondary">{dict.common.ctaSpecSheet}</Link>
        </div>
      )}
      </div>
      {aside}
    </header>
  );
}
