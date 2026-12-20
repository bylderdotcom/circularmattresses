import type { Fact } from "@/content/types";

/** Key Facts block, rendered directly below the H1 on every page (GEO: extractable spec summary). */
export function KeyFacts({ title, facts, className = "" }: { title: string; facts: Fact[]; className?: string }) {
  return (
    <section aria-label={title} className={`rounded-2xl border border-line/80 bg-white/75 p-5 backdrop-blur-md sm:p-6 ${className}`}>
      <h2 className="eyebrow mb-4">{title}</h2>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:gap-x-8">
        {facts.map((f) => (
          <div key={f.label} className="border-t border-line pt-3">
            <dt className="text-xs text-muted">{f.label}</dt>
            <dd className="mt-0.5 font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
