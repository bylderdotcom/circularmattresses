import type { Section } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import type { MediaKey } from "@/lib/media";
import { Figure } from "./Figure";

function Body({ s }: { s: Section }) {
  return (
    <>
      <h2 id={`${s.id}-h`} className="heading text-3xl sm:text-4xl">{s.h2}</h2>
      <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-muted">
        {s.paras?.map((p) => <p key={p}>{p}</p>)}
        {s.bullets && (
          <ul className="space-y-3">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

/** Sections with an image alternate left/right; text-only sections are grouped in a calm two-column grid. */
export function Sections({ sections, locale, media = {} }: { sections: Section[]; locale: Locale; media?: Partial<Record<string, MediaKey>> }) {
  const out: React.ReactNode[] = [];
  let textRun: Section[] = [];
  let imageIndex = 0;
  const flush = () => {
    if (!textRun.length) return;
    const run = textRun;
    out.push(
      <div key={run[0].id} className="container-x py-12 md:py-16">
        <div className={`grid gap-12 ${run.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
          {run.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="reveal border-t border-line pt-8"><Body s={s} /></section>
          ))}
        </div>
      </div>,
    );
    textRun = [];
  };
  for (const s of sections) {
    const m = media[s.id];
    if (!m) { textRun.push(s); continue; }
    flush();
    const flip = imageIndex++ % 2 === 1;
    out.push(
      <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="container-x py-12 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className={`reveal ${flip ? "md:order-2" : ""}`}><Figure locale={locale} media={m} /></div>
          <div className="reveal"><Body s={s} /></div>
        </div>
      </section>,
    );
  }
  flush();
  return <>{out}</>;
}
