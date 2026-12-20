import type { Dictionary } from "@/content/types";

export function ComparisonTable({ dict }: { dict: Dictionary }) {
  const c = dict.comparison;
  return (
    <section aria-labelledby="comparison-h" className="container-x py-12 md:py-20">
      <h2 id="comparison-h" className="heading reveal mb-8 text-3xl sm:text-4xl">{c.title}</h2>
      <div className="reveal overflow-x-auto rounded-2xl border border-line">
        <table className="data-table min-w-[640px]">
          <caption className="sr-only">{c.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{c.headers[0]}</th>
              <th scope="col" className="hl">{c.headers[1]}</th>
              <th scope="col">{c.headers[2]}</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([k, a, b]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td className="hl font-medium">{a}</td>
                <td className="text-muted">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function TiersTable({ dict }: { dict: Dictionary }) {
  const t = dict.tiers;
  return (
    <section aria-labelledby="tiers-h" className="container-x py-12 md:py-20">
      <h2 id="tiers-h" className="heading reveal mb-8 text-3xl sm:text-4xl">{t.title}</h2>
      <div className="reveal overflow-x-auto rounded-2xl border border-line">
        <table className="data-table min-w-[720px]">
          <caption className="sr-only">{t.caption}</caption>
          <thead>
            <tr>{t.headers.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {t.rows.map(([k, ...cells]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                {cells.map((c, i) => <td key={i}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">{t.note}</p>
    </section>
  );
}
