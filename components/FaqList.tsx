import type { Faq } from "@/content/types";

export function FaqList({ title, items }: { title: string; items: Faq[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-h" className="container-x py-8">
      <h2 id="faq-h" className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="divide-y divide-line rounded-xl border border-line">
        {items.map((f) => (
          <details key={f.q} className="group p-5" open>
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <h3 className="inline">{f.q}</h3>
            </summary>
            <p className="mt-2 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
