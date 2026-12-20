import { metadataFor, resolveLocale, trailFor, type LocaleParams } from "@/lib/page";
import { getDictionary } from "@/content";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { EmailRequest } from "@/components/EmailRequest";

export const generateMetadata = metadataFor("rfq");

export default async function RequestQuotePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.pages.rfq;
  const trail = trailFor(locale, "rfq");
  return (
    <>
      <JsonLd data={[faqLd(p.faq), breadcrumbLd(locale, trail)]} />
      <Breadcrumbs locale={locale} trail={trail} />
      <PageHero locale={locale} dict={dict} h1={p.h1} lead={p.lead} facts={p.facts} showCtas={false} />
      <section aria-label={p.h1} className="container-x pb-8">
        <EmailRequest locale={locale} />
      </section>
      <FaqList title={dict.common.faqTitle} items={p.faq} />
    </>
  );
}
