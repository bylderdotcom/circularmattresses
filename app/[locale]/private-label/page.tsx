import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd, productLd, offerCatalogLd, TIER_RANGES } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Sections } from "@/components/Sections";
import { RangeSection } from "@/components/RangeSection";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { LandingLinks } from "@/components/LandingLinks";
import { CapacityRunway } from "@/components/CapacityRunway";
import { ComparisonTable, TiersTable } from "@/components/Tables";

export const generateMetadata = metadataFor("privateLabel");

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.privateLabel;
  const trail = trailFor(locale, "privateLabel");
  return (
    <>
      <JsonLd data={[productLd(locale, dict.pages.home.h1, dict.pages.home.metaDescription), offerCatalogLd(locale, dict.tiers.title, TIER_RANGES.map((t, i) => ({ name: dict.tiers.headers[i + 1], description: dict.tiers.rows[0][i + 1], minValue: t.minValue, maxValue: "maxValue" in t ? t.maxValue : undefined }))), faqLd(p.faq), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={p.h1} lead={p.lead} facts={p.facts} media="factory" />
      <Sections sections={p.sections} locale={locale} media={{ custom: "ticking" }} />
      <RangeSection locale={locale} />
      <TiersTable dict={dict} />
      <ComparisonTable dict={dict} />
      <CapacityRunway locale={locale} />
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <LandingLinks locale={locale} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
