"use client";

import { usePathname } from "next/navigation";
import { locales, localeLabel, localePath, type Locale } from "@/lib/i18n";

/** Links to the same page in every locale. Strips any locale prefix (incl. the internal /en rewrite). */
export function LocaleSwitcher({ current, label, compact = false, landings }: {
  current: Locale; label: string; compact?: boolean;
  /** Landing pages exist per locale under different slugs: bare path → target per locale. */
  landings?: Record<string, Partial<Record<Locale, string>>>;
}) {
  const pathname = usePathname() || "/";
  const bare = pathname.replace(/^\/(en|de-de|fr-fr|nl-nl)(?=\/|$)/i, "") || "/";
  const path = bare.endsWith("/") ? bare : `${bare}/`;
  const landing = landings?.[path];
  const href = (l: Locale) => localePath(l, landing ? landing[l] ?? "/" : path);
  const short = (l: Locale) => (l === "en" ? "EN" : l.slice(0, 2).toUpperCase());
  if (compact) {
    return (
      <details className="relative">
        <summary aria-label={label} className="cursor-pointer list-none whitespace-nowrap rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold">{short(current)} ▾</summary>
        <nav aria-label={label} className="absolute right-0 mt-2 w-40 rounded-xl border border-line bg-white p-2 shadow-lg">
          {locales.map((l) => (
            <a key={l} href={href(l)} hrefLang={l === "en" ? "en" : l} aria-current={l === current ? "true" : undefined}
              className={`block rounded px-2 py-1.5 text-sm ${l === current ? "bg-paper font-semibold" : "hover:bg-paper"}`}>
              {localeLabel[l]}
            </a>
          ))}
        </nav>
      </details>
    );
  }
  return (
    <nav aria-label={label} className="flex gap-1 text-xs">
      {locales.map((l) => (
        <a
          key={l}
          href={href(l)}
          hrefLang={l === "en" ? "en" : l}
          lang={l === "en" ? "en" : l.slice(0, 2)}
          aria-current={l === current ? "true" : undefined}
          className={`rounded px-2 py-1 font-semibold uppercase ${l === current ? "bg-ink text-white" : "text-muted hover:bg-paper"}`}
          title={localeLabel[l]}
        >
          {l === "en" ? "EN" : l.slice(0, 2)}
        </a>
      ))}
    </nav>
  );
}
