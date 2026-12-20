import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/types";
import { MEDIA, MEDIA_ALT } from "@/lib/media";
import { Ctas } from "./PageHero";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="cta-h" className="container-x py-16 md:py-24">
      <div className="reveal grid overflow-hidden rounded-[2rem] bg-sand md:grid-cols-[1.2fr_0.8fr]">
        <div className="p-8 sm:p-12 lg:p-16">
          <h2 id="cta-h" className="heading text-3xl sm:text-4xl lg:text-5xl">{dict.cta.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{dict.cta.body}</p>
          <div className="mt-8"><Ctas locale={locale} dict={dict} /></div>
        </div>
        <div className="relative hidden min-h-72 md:block">
          <Image src={MEDIA.ticking.src} alt={MEDIA_ALT[locale].ticking} fill sizes="35vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
