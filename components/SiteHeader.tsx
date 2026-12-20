import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const links = [
    { href: routes.specifications, label: n.specifications },
    { href: routes.privateLabel, label: n.privateLabel },
    { href: routes.hospitality, label: n.hospitality },
    { href: routes.retail, label: n.retail },
    { href: routes.logistics, label: n.logistics },
    { href: routes.espr, label: n.espr },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link href={localePath(locale, routes.home)} className="flex items-center gap-2.5 text-[1.05rem] font-semibold tracking-tight">
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
            <circle cx="13" cy="13" r="11" fill="none" stroke="#4f6852" strokeWidth="3" strokeDasharray="52 10" />
            <circle cx="13" cy="13" r="4" fill="#4f6852" />
          </svg>
          <span>CircularMattresses<span className="text-moss">.com</span></span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-4 whitespace-nowrap text-sm font-medium xl:flex">
          {links.map((l) => (
            <Link key={l.href} href={localePath(locale, l.href)} className="text-muted hover:text-ink">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LocaleSwitcher current={locale} label={n.language} compact />
          <Link href={localePath(locale, routes.rfq)} className="btn btn-primary hidden whitespace-nowrap !px-4 !py-2 text-sm sm:inline-flex">{n.rfq}</Link>
          <details className="relative xl:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">{n.menu}</summary>
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-line bg-white p-3 shadow-xl">
              <ul className="space-y-1">
                {links.map((l) => (
                  <li key={l.href}><Link href={localePath(locale, l.href)} className="block rounded px-2 py-2 hover:bg-paper">{l.label}</Link></li>
                ))}
              </ul>
              <Link href={localePath(locale, routes.rfq)} className="btn btn-primary mt-3 w-full sm:hidden">{n.rfq}</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
