import Image from "next/image";
import { MEDIA, MEDIA_ALT, type MediaKey } from "@/lib/media";
import type { Locale } from "@/lib/i18n";

export function Figure({ locale, media, className = "", aspect = "aspect-[4/3]", sizes = "(min-width: 1024px) 50vw, 100vw", priority = false }: {
  locale: Locale; media: MediaKey; className?: string; aspect?: string; sizes?: string; priority?: boolean;
}) {
  const m = MEDIA[media];
  const alt = MEDIA_ALT[locale];
  return (
    <figure className={`group relative overflow-hidden rounded-[1.75rem] bg-paper ${aspect} ${className}`}>
      <Image src={m.src} alt={alt[media]} fill sizes={sizes} priority={priority}
        style={m.position ? { objectPosition: m.position } : undefined} className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
    </figure>
  );
}
