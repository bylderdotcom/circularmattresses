import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const links: [string, string][] = [
    [routes.specifications, n.specifications],
    [routes.privateLabel, n.privateLabel],
    [routes.hospitality, n.hospitality],
    [routes.retail, n.retail],
    [routes.espr, n.espr],
    [routes.rfq, n.rfq],
  ];
  return (
    <footer className="mt-12 border-t border-line bg-paper">
      <div className="container-x grid gap-8 py-10 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="font-bold">CircularMattresses.com</p>
          <p className="mt-2 max-w-md text-sm text-muted">{dict.common.footerTagline}</p>
          <p className="mt-4 max-w-md text-xs text-muted">{dict.common.footerDisclaimer}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm">
          {links.map(([href, label]) => (
            <li key={href}><Link href={localePath(locale, href)} className="text-muted hover:text-ink">{label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="container-x border-t border-line py-4 text-xs text-muted">© {new Date().getFullYear()} CircularMattresses.com</div>
    </footer>
  );
}
