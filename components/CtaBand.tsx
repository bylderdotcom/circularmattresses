import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="cta-h" className="container-x py-12">
      <div className="rounded-2xl bg-ink px-6 py-10 text-white sm:px-10">
        <h2 id="cta-h" className="text-2xl font-bold sm:text-3xl">{dict.cta.title}</h2>
        <p className="mt-3 max-w-2xl text-white/80">{dict.cta.body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={localePath(locale, routes.rfq)} className="btn bg-white text-ink hover:bg-mint">{dict.common.ctaQuote}</Link>
          <Link href={`${localePath(locale, routes.rfq)}?type=spec-sheet`} className="btn border border-white/60 text-white hover:bg-white/10">{dict.common.ctaSpecSheet}</Link>
        </div>
      </div>
    </section>
  );
}
