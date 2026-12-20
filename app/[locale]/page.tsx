import Image from "next/image";
import Link from "next/link";
import { localePath, routes } from "@/lib/i18n";
import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd, productLd } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Sections } from "@/components/Sections";
import { ComparisonTable } from "@/components/Tables";
import { CrossSection } from "@/components/CrossSection";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";

export const generateMetadata = metadataFor("home");

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.home;
  return (
    <>
      <JsonLd data={[productLd(locale, p.h1, p.metaDescription), faqLd(p.faq), breadcrumbLd(locale, trailFor(locale, "home"))]} />
      <PageHero
        locale={locale}
        dict={dict}
        h1={p.h1}
        lead={p.lead}
        facts={p.facts}
        aside={
          <Image
            src="/images/mattresses/circular-mattress-placeholder.svg"
            alt={dict.common.mattressAlt}
            width={800}
            height={600}
            priority
            unoptimized
            className="w-full rounded-2xl border border-line"
          />
        }
      />
      <Sections sections={p.sections} />
      <CrossSection dict={dict} />
      <ComparisonTable dict={dict} />
      <section aria-labelledby="industries-h" className="container-x py-8">
        <h2 id="industries-h" className="mb-4 text-2xl font-bold tracking-tight">{dict.industriesTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.industryCards.map((c) => (
            <Link key={c.title} href={localePath(locale, routes[c.route])} className="rounded-xl border border-line p-5 transition hover:border-moss hover:shadow-sm">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-moss">{dict.common.learnMore} →</span>
            </Link>
          ))}
        </div>
      </section>
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
