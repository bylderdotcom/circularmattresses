import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL, absoluteUrl, hreflang, isLocale, localePath, routes, type Locale } from "@/lib/i18n";
import { LANDINGS, findLanding, landingAlternates, landingPath } from "@/lib/landing";
import type { Landing, LandingSection } from "@/lib/landing/types";
import { RANGE_COPY, RANGE_KEYS } from "@/lib/range";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero, Ctas } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { Figure } from "@/components/Figure";
import { RichText, plain } from "@/components/RichText";
import { TiersTable } from "@/components/Tables";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ locale: l.locale, slug: l.slug }));
}

async function resolve(params: Params["params"]): Promise<Landing> {
  const { locale, slug } = await params;
  const l = isLocale(locale) ? findLanding(locale, slug) : undefined;
  if (!l) notFound();
  return l;
}

const OG_LOCALE: Record<Locale, string> = { en: "en_GB", "de-de": "de_DE", "fr-fr": "fr_FR", "nl-nl": "nl_NL" };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = await resolve(params);
  const url = absoluteUrl(l.locale, landingPath(l));
  return {
    metadataBase: new URL(SITE_URL),
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: url, languages: landingAlternates(l) },
    openGraph: {
      type: "website", siteName: SITE_NAME, url, title: l.metaTitle, description: l.metaDescription, locale: OG_LOCALE[l.locale],
      images: [{ url: "/images/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: l.metaTitle, description: l.metaDescription },
    robots: { index: true, follow: true },
    other: { "content-language": hreflang[l.locale] },
  };
}

function Body({ s }: { s: LandingSection }) {
  return (
    <>
      <h2 id={`${s.id}-h`} className="heading text-3xl sm:text-4xl">{s.h2}</h2>
      <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-muted">
        {s.paras?.map((p) => <p key={p}><RichText text={p} /></p>)}
        {s.bullets && (
          <ul className="space-y-3">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                <span><RichText text={b} /></span>
              </li>
            ))}
          </ul>
        )}
        {s.table && (
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="data-table w-full text-left text-[0.95rem]">
              <caption className="sr-only">{s.table.caption}</caption>
              <thead><tr>{s.table.headers.map((h) => <th key={h} scope="col" className="border-b border-line px-4 py-3 font-semibold text-ink">{h}</th>)}</tr></thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r.join("|")} className="border-b border-line last:border-0">
                    {r.map((c, i) => i === 0
                      ? <th key={i} scope="row" className="px-4 py-3 font-medium text-ink">{c}</th>
                      : <td key={i} className="px-4 py-3"><RichText text={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

/** Range overview from lib/range.ts (names, materials, height, circularity) — no variant counts here. */
function RangeOverview({ locale }: { locale: Locale }) {
  const r = RANGE_COPY[locale];
  const rows = r.rows.filter((_, i) => [1, 2, 4, 7].includes(i));
  return (
    <section aria-labelledby="range-h" className="container-x py-12 md:py-16">
      <p className="eyebrow">{r.eyebrow}</p>
      <h2 id="range-h" className="heading mt-3 text-3xl sm:text-4xl">{r.title}</h2>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="data-table w-full text-left text-[0.95rem]">
          <caption className="sr-only">{r.caption}</caption>
          <thead><tr><th scope="col" className="px-4 py-3" />{RANGE_KEYS.map((k) => <th key={k} scope="col" className="border-b border-line px-4 py-3 font-semibold text-ink">{r.names[k]}</th>)}</tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-3 font-medium text-ink">{row.label}</th>
                {row.values.map((v, i) => <td key={i} className="px-4 py-3 text-muted">{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted">{r.note} <Link href={localePath(locale, routes.specifications)} className="font-medium text-moss underline underline-offset-4">→ {getDictionary(locale).nav.specifications}</Link></p>
    </section>
  );
}

export default async function LandingPage({ params }: Params) {
  const l = await resolve(params);
  const locale = l.locale;
  const dict = getDictionary(locale);
  const trail = [{ name: dict.pages.home.breadcrumb, path: routes.home }, { name: l.breadcrumb, path: landingPath(l) }];

  const blocks: React.ReactNode[] = [];
  let flip = false;
  for (const s of l.sections) {
    const m = l.sectionMedia?.[s.id];
    blocks.push(
      m ? (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="container-x py-12 md:py-16">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={`reveal ${flip ? "md:order-2" : ""}`}><Figure locale={locale} media={m} /></div>
            <div className="reveal"><Body s={s} /></div>
          </div>
        </section>
      ) : (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="container-x py-10 md:py-14">
          <div className="reveal max-w-3xl border-t border-line pt-8"><Body s={s} /></div>
        </section>
      ),
    );
    if (m) flip = !flip;
    if (l.rangeAfter === s.id) blocks.push(<RangeOverview key="range" locale={locale} />);
    if (l.tiersAfter === s.id) blocks.push(<TiersTable key="tiers" dict={dict} />);
  }

  return (
    <>
      <JsonLd data={[faqLd(l.faq.map((f) => ({ q: f.q, a: plain(f.a) }))), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={l.h1} lead={l.lead} facts={l.facts} media={l.media} />
      {blocks}
      <FaqList title={dict.common.faqTitle} items={l.faq.map((f) => ({ q: f.q, a: plain(f.a) }))} />
      {l.sources && l.sources.length > 0 && (
        <section aria-labelledby="sources-h" className="container-x pb-8">
          <div className="max-w-3xl rounded-2xl border border-line bg-white p-6 text-sm">
            <h2 id="sources-h" className="heading text-xl">{l.sourcesTitle}</h2>
            <ul className="mt-3 space-y-2 text-muted">
              {l.sources.map((s) => (
                <li key={s.href}><a href={s.href} rel="noopener" target="_blank" className="font-medium text-moss underline underline-offset-4">{s.label}</a>{s.note && <> — {s.note}</>}</li>
              ))}
            </ul>
            {l.checked && <p className="mt-4 text-xs text-muted">{l.checkedLabel} {new Intl.DateTimeFormat(hreflang[locale], { day: "numeric", month: "long", year: "numeric" }).format(new Date(l.checked))}</p>}
          </div>
        </section>
      )}
      <section aria-labelledby="cta-h" className="container-x py-16 md:py-20">
        <div className="reveal rounded-[2rem] bg-sand p-8 sm:p-12 lg:p-16">
          <h2 id="cta-h" className="heading text-3xl sm:text-4xl">{l.cta.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted"><RichText text={l.cta.body} /></p>
          <div className="mt-8"><Ctas locale={locale} dict={dict} /></div>
        </div>
      </section>
    </>
  );
}
