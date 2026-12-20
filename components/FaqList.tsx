import type { Faq } from "@/content/types";

export function FaqList({ title, items }: { title: string; items: Faq[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-h" className="container-x py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 id="faq-h" className="heading reveal text-3xl sm:text-4xl">{title}</h2>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-5" open>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-medium">{f.q}</h3>
                <span aria-hidden className="mt-1 text-xl leading-none text-moss transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
