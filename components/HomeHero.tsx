import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Dictionary, PageCopy } from "@/content/types";
import { MEDIA_ALT } from "@/lib/media";
import { KeyFacts } from "./KeyFacts";
import { Ctas } from "./PageHero";
import { HeroVideo } from "./HeroVideo";

export function HomeHero({ locale, dict, page }: { locale: Locale; dict: Dictionary; page: PageCopy }) {
  return (
    <header className="relative isolate overflow-hidden">
      {/* Mobile: image on top. Desktop: full-bleed image behind a soft cream fade. */}
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <Image src="/images/mood/hero-video-poster.jpg" alt={MEDIA_ALT[locale].heroBedroom} fill priority sizes="100vw" className="object-cover object-[70%_50%]" />
        <HeroVideo />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-cream via-cream/85 to-cream/0 md:block lg:via-cream/75" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent md:hidden" />
      </div>
      <div className="container-x relative pb-16 pt-2 md:py-24 lg:py-32">
        <div className="max-w-2xl">
          <p className="eyebrow rise">{dict.common.moqBadge}</p>
          <h1 className="display rise rise-2 mt-4 text-4xl sm:text-6xl lg:text-7xl">{page.h1}</h1>
          <KeyFacts title={dict.common.keyFacts} facts={page.facts} className="rise rise-3 mt-8" />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{page.lead}</p>
          <div className="mt-8"><Ctas locale={locale} dict={dict} /></div>
        </div>
      </div>
    </header>
  );
}
