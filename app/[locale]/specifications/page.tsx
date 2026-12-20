import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd, productLd } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Sections } from "@/components/Sections";
import { RangeSection } from "@/components/RangeSection";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { CrossSection } from "@/components/CrossSection";
import { ComparisonTable } from "@/components/Tables";

export const generateMetadata = metadataFor("specifications");

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.specifications;
  const trail = trailFor(locale, "specifications");
  return (
    <>
      <JsonLd data={[productLd(locale, dict.pages.home.h1, p.metaDescription), faqLd(p.faq), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={p.h1} lead={p.lead} facts={p.facts} media="layers" />
      <CrossSection dict={dict} />
      <Sections sections={p.sections} locale={locale} media={{ polyester: "materials", production: "factory" }} />
      <RangeSection locale={locale} />
      <ComparisonTable dict={dict} />
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
