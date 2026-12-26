import { LogoMark, Wordmark } from "./Logo";
import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";
import { COMPANY, COMPANY_TEXT } from "@/lib/company";
import { TRUST } from "@/lib/trust";
import { landingPath, landingsFor } from "@/lib/landing";

const COMPANY_LABEL: Record<Locale, { title: string; contact: string }> = {
  en: { title: "Dutch company", contact: "Contact" },
  "de-de": { title: "Niederländisches Unternehmen", contact: "Kontakt" },
  "fr-fr": { title: "Société néerlandaise", contact: "Contact" },
  "nl-nl": { title: "Nederlands bedrijf", contact: "Contact" },
};

const ICONS = [
  // map pin (origin)
  <path key="o" d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Zm0-7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  // robot arm
  <path key="r" d="M4 20h8M8 20v-4m0 0 5-6m-5 6a2 2 0 1 1 0-.01M13 10l4-2m-4 2a2 2 0 1 1 0-.01M17 8l2 3m-2-3 1-3" />,
  // repeat / consistency
  <path key="c" d="M4 9a8 8 0 0 1 14-3l2 2m0-4v4h-4M20 15a8 8 0 0 1-14 3l-2-2m0 4v-4h4" />,
];

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const links: [string, string][] = [
    [routes.specifications, n.specifications],
    [routes.privateLabel, n.privateLabel],
    [routes.hospitality, n.hospitality],
    [routes.retail, n.retail],
    [routes.logistics, n.logistics],
    [routes.about, n.about],
    [routes.espr, n.espr],
    [routes.rfq, n.rfq],
  ];
  return (
    <footer className="mt-8 border-t border-line bg-paper">
      <section aria-label={TRUST[locale].label} className="border-b border-line bg-sand/60">
        <div className="container-x grid gap-8 py-10 md:grid-cols-3">
          {TRUST[locale].items.map((t, i) => (
            <div key={t.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss text-cream">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[i]}</svg>
              </span>
              <div>
                <p className="heading text-lg">{t.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3"><LogoMark id="logo-f" size={44} /><Wordmark className="text-[1.75rem] leading-none" /></p>
          <p className="mt-2 max-w-md text-sm text-muted">{dict.common.footerTagline}</p>
          <p className="mt-4 max-w-md text-xs text-muted">{dict.common.footerDisclaimer}</p>
        </div>
        <address className="not-italic rounded-2xl border border-line bg-cream p-5 text-sm leading-relaxed">
          <p className="eyebrow">{COMPANY_LABEL[locale].title}</p>
          <p className="mt-2 font-semibold text-ink">{COMPANY.legalName}</p>
          <p className="text-muted">{COMPANY.street}<br />{COMPANY.postalCode} {COMPANY.city}<br />{COMPANY_TEXT[locale].country}</p>
          <p className="mt-3 text-muted">{COMPANY_TEXT[locale].kvk} {COMPANY.kvk}<br />{COMPANY_TEXT[locale].vat} {COMPANY.vatId}</p>
          <p className="mt-3 text-muted">{COMPANY_LABEL[locale].contact}</p>
          <p><a href={`mailto:${COMPANY.email}`} className="font-semibold text-moss underline-offset-4 hover:underline">{COMPANY.email}</a></p>
          <p><a href={COMPANY.whatsappUrl} rel="noopener" className="font-semibold text-moss underline-offset-4 hover:underline">WhatsApp {COMPANY.whatsappDisplay}</a></p>
        </address>
        <ul className="grid h-fit grid-cols-1 gap-2 text-sm sm:grid-cols-2 md:grid-cols-1">
          {links.map(([href, label]) => (
            <li key={href}><Link href={localePath(locale, href)} className="text-muted hover:text-ink">{label}</Link></li>
          ))}
          {landingsFor(locale).map((l) => (
            <li key={l.key}><Link href={localePath(locale, landingPath(l))} className="text-muted hover:text-ink">{l.breadcrumb}</Link></li>
          ))}
        </ul>
      </div>
      <div className="container-x border-t border-line py-4 text-xs text-muted">
        <p>{COMPANY_TEXT[locale].operatedBy} {COMPANY.legalName}, {COMPANY.city} ({COMPANY_TEXT[locale].country})</p>
        <p className="mt-1">© {new Date().getFullYear()} {COMPANY.legalName}</p>
      </div>
    </footer>
  );
}
