import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Sections } from "@/components/Sections";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { LandingLinks } from "@/components/LandingLinks";
import { ComparisonTable, TiersTable } from "@/components/Tables";

export const generateMetadata = metadataFor("retail");

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.retail;
  const trail = trailFor(locale, "retail");
  return (
    <>
      <JsonLd data={[faqLd(p.faq), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={p.h1} lead={p.lead} facts={p.facts} media="ticking" />
      <Sections sections={p.sections} locale={locale} media={{ range: "materials" }} />
      <TiersTable dict={dict} />
      <ComparisonTable dict={dict} />
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <LandingLinks locale={locale} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
