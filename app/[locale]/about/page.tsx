import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Sections } from "@/components/Sections";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";

export const generateMetadata = metadataFor("about");

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.about;
  const trail = trailFor(locale, "about");
  return (
    <>
      <JsonLd data={[faqLd(p.faq), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={p.h1} lead={p.lead} facts={p.facts} media="bedroomDetail" />
      <Sections sections={p.sections} locale={locale} media={{ production: "factory" }} />
      <FaqList title={dict.common.faqTitle} items={p.faq} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
