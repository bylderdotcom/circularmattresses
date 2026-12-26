import Link from "next/link";
import { localePath, routes } from "@/lib/i18n";
import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd, productLd } from "@/lib/jsonld";
import { HomeHero } from "@/components/HomeHero";
import { Sections } from "@/components/Sections";
import { ComparisonTable } from "@/components/Tables";
import { CrossSection } from "@/components/CrossSection";
import { RangeSection } from "@/components/RangeSection";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { LandingLinks } from "@/components/LandingLinks";
import { CapacityRunway } from "@/components/CapacityRunway";

export const generateMetadata = metadataFor("home");

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.home;
  return (
    <>
      <JsonLd data={[productLd(locale, p.h1, p.metaDescription), faqLd(p.faq), breadcrumbLd(locale, trailFor(locale, "home"))]} />
      <HomeHero locale={locale} dict={dict} page={p} />
      <Sections sections={p.sections} locale={locale} media={{ architecture: "layers", "private-label": "ticking", production: "factory" }} />
      <RangeSection locale={locale} />
      <CrossSection dict={dict} />
      <ComparisonTable dict={dict} />
      <section aria-labelledby="industries-h" className="container-x py-16 md:py-24">
        <h2 id="industries-h" className="heading reveal mb-10 text-3xl sm:text-4xl">{dict.industriesTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.industryCards.map((c) => (
            <Link key={c.title} href={localePath(locale, routes[c.route])} className="reveal group flex flex-col rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-sand hover:shadow-[0_18px_40px_-24px_rgba(42,37,32,0.35)]">
              <h3 className="heading text-xl">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
              <span className="mt-5 inline-block text-sm font-semibold text-moss transition-transform group-hover:translate-x-1">{dict.common.learnMore} →</span>
            </Link>
          ))}
        </div>
      </section>
      <CapacityRunway locale={locale} />
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <LandingLinks locale={locale} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
