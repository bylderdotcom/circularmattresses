import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";
import { COMPANY, COMPANY_TEXT } from "@/lib/company";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const links: [string, string][] = [
    [routes.specifications, n.specifications],
    [routes.privateLabel, n.privateLabel],
    [routes.hospitality, n.hospitality],
    [routes.retail, n.retail],
    [routes.logistics, n.logistics],
    [routes.espr, n.espr],
    [routes.rfq, n.rfq],
  ];
  return (
    <footer className="mt-8 border-t border-line bg-paper">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="heading text-2xl">CircularMattresses.com</p>
          <p className="mt-2 max-w-md text-sm text-muted">{dict.common.footerTagline}</p>
          <p className="mt-4 max-w-md text-xs text-muted">{dict.common.footerDisclaimer}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm">
          {links.map(([href, label]) => (
            <li key={href}><Link href={localePath(locale, href)} className="text-muted hover:text-ink">{label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="container-x border-t border-line py-4 text-xs text-muted">
        <address className="not-italic">
          {COMPANY_TEXT[locale].operatedBy} <strong className="font-semibold text-ink">{COMPANY.legalName}</strong>
          {" · "}{COMPANY.street}, {COMPANY.postalCode} {COMPANY.city}, {COMPANY_TEXT[locale].country}
          {" · "}{COMPANY_TEXT[locale].kvk} {COMPANY.kvk}
          {" · "}{COMPANY_TEXT[locale].vat} {COMPANY.vatId}
        </address>
        <p className="mt-1">© {new Date().getFullYear()} {COMPANY.legalName}</p>
      </div>
    </footer>
  );
}
