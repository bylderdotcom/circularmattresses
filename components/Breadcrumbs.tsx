import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

export function Breadcrumbs({ locale, trail }: { locale: Locale; trail: { name: string; path: string }[] }) {
  if (trail.length < 2) return null;
  return (
    <nav aria-label="Breadcrumb" className="container-x pt-8 text-sm text-muted">
      <ol className="flex flex-wrap gap-1">
        {trail.map((t, i) => (
          <li key={t.path} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>›</span>}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-ink">{t.name}</span>
            ) : (
              <Link href={localePath(locale, t.path)} className="hover:underline">{t.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
