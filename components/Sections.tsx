import type { Section } from "@/content/types";

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="container-x py-8">
          <h2 id={`${s.id}-h`} className="mb-3 text-2xl font-bold tracking-tight">{s.h2}</h2>
          <div className="max-w-3xl space-y-3 text-muted">
            {s.paras?.map((p) => <p key={p}>{p}</p>)}
            {s.bullets && (
              <ul className="space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />{b}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
