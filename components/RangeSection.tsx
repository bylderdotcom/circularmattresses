import type { Locale } from "@/lib/i18n";
import { RANGE_COPY, RANGE_FACTS, RANGE_KEYS } from "@/lib/range";
import { ACCENT, INK, SKETCH_FILL, SKETCH_PAPER, SketchFilter } from "./SketchDefs";

/** Three-build range: illustrated cards (own schematic drawings) + semantic comparison table. */
function BuildIcon({ k }: { k: (typeof RANGE_KEYS)[number] }) {
  const springs = [0, 1, 2, 3, 4, 5].map((i) => 14 + i * 22);
  return (
    <svg viewBox="0 0 150 92" aria-hidden className="w-full rounded-xl" style={{ background: SKETCH_PAPER }}>
      <SketchFilter id={`bi-${k}`} />
      <g filter={`url(#bi-${k})`} fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1">
        <rect x="4" y="4" width="142" height="10" rx="5" fill={SKETCH_FILL} strokeWidth="1.4" />
        {[24, 52, 80, 108].map((x) => <path key={x} d={`M${x} 9 q14 -4 28 0`} stroke={ACCENT} strokeWidth="0.9" />)}
        {k === "pure" && <><rect x="8" y="17" width="134" height="7" rx="2" fill={SKETCH_FILL} /><rect x="8" y="26" width="134" height="7" rx="2" fill={SKETCH_FILL} /></>}
        {k === "comfort" && <>
          <rect x="8" y="17" width="134" height="5" rx="2" fill={SKETCH_FILL} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <ellipse key={i} cx={15 + i * 13.5} cy="28" rx="6" ry="4" fill={SKETCH_FILL} />)}
        </>}
        {k === "latex" && <>
          <rect x="8" y="17" width="134" height="16" rx="3" fill={SKETCH_FILL} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <circle key={i} cx={14 + i * 12.2} cy="25" r="2" stroke={ACCENT} strokeWidth="0.8" />)}
        </>}
        <line x1="8" y1="37" x2="142" y2="37" stroke={ACCENT} strokeDasharray="3 4" />
        {springs.map((x) => (
          <g key={x}>
            <rect x={x - 6} y="41" width="20" height="36" rx="6" opacity="0.75" />
            <path d={`M${x} 45 L${x + 8} 50 L${x} 55 L${x + 8} 60 L${x} 65 L${x + 8} 70 L${x} 74`} strokeWidth="1.3" />
          </g>
        ))}
        <rect x="4" y="80" width="142" height="8" rx="4" fill={SKETCH_FILL} strokeWidth="1.4" />
      </g>
    </svg>
  );
}

function ProfileFigure({ code }: { code: "X" | "Y" | "I" }) {
  // Own simple silhouettes in the ink line-sketch style: shoulder, waist and hip half-widths.
  const [sh, wa, hi] = { X: [15, 8, 15], Y: [16, 9, 10], I: [12, 10, 10] }[code];
  const d = `M${32 - sh} 22 Q32 18 ${32 + sh} 22 L${32 + wa} 42 L${32 + hi} 58 L38 86 L26 86 L${32 - hi} 58 L${32 - wa} 42 Z`;
  return (
    <svg viewBox="0 0 64 92" aria-hidden className="h-24 w-[4.25rem] shrink-0 rounded-lg" style={{ background: SKETCH_PAPER }}>
      <SketchFilter id={`pf-${code}`} />
      <g filter={`url(#pf-${code})`} stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="10" r="6.5" fill={SKETCH_FILL} strokeWidth="1.3" />
        <path d={d} fill={SKETCH_FILL} strokeWidth="1.3" />
        <line x1="32" y1="24" x2="32" y2="84" strokeWidth="0.6" opacity="0.45" />
        {/* width markers at shoulder, waist and hip */}
        {([[22, sh], [42, wa], [58, hi]] as const).map(([y, w]) => (
          <line key={y} x1={32 - w - 3} y1={y} x2={32 + w + 3} y2={y} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={20 + i * 6} y1="89" x2={24 + i * 6} y2="89" strokeWidth="0.7" opacity="0.6" />)}
      </g>
    </svg>
  );
}

export function RangeSection({ locale }: { locale: Locale }) {
  const c = RANGE_COPY[locale];
  return (
    <section aria-labelledby="range-h" id="range" className="container-x py-16 md:py-24">
      <p className="eyebrow reveal">{c.eyebrow}</p>
      <h2 id="range-h" className="heading reveal mt-3 max-w-3xl text-3xl sm:text-4xl">{c.title}</h2>
      <p className="reveal mt-5 max-w-3xl text-[1.05rem] leading-relaxed text-muted">{c.intro}</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {RANGE_KEYS.map((k) => (
          <article key={k} className="reveal flex flex-col rounded-2xl border border-line bg-white p-6">
            <BuildIcon k={k} />
            <h3 className="heading mt-6 text-2xl">{c.names[k]}</h3>
            <p className="mt-1 text-sm text-muted">{c.feel[k]}</p>
            <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
              <div><dt className="text-[11px] uppercase tracking-wider text-muted">{c.rows[3].label}</dt><dd className="heading mt-1 text-xl">{RANGE_FACTS[k].layers}</dd></div>
              <div><dt className="text-[11px] uppercase tracking-wider text-muted">{c.rows[4].label}</dt><dd className="heading mt-1 text-xl">{RANGE_FACTS[k].heightCm}<span className="text-sm"> cm</span></dd></div>
              <div><dt className="text-[11px] uppercase tracking-wider text-muted">{c.rows[7].label}</dt><dd className="heading mt-1 text-xl">{RANGE_FACTS[k].circularPct}%</dd></div>
            </dl>
          </article>
        ))}
      </div>
      <div className="reveal mt-10 overflow-x-auto rounded-2xl border border-line">
        <table className="data-table min-w-[720px]">
          <caption className="sr-only">{c.caption}</caption>
          <thead>
            <tr><th scope="col"></th>{RANGE_KEYS.map((k) => <th key={k} scope="col">{c.names[k]}</th>)}</tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.label}><th scope="row">{r.label}</th>{r.values.map((v, i) => <td key={i} className={i === 2 && r.values[0] !== v ? "hl" : undefined}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="reveal mt-12 rounded-2xl border border-line bg-paper p-6 md:p-8">
        <h3 className="heading text-2xl">{c.profilesTitle}</h3>
        <p className="mt-2 max-w-3xl text-muted">{c.profilesIntro}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {c.profiles.map((p) => (
            <li key={p.code} className="flex items-center gap-4 rounded-xl bg-white p-4">
              <ProfileFigure code={p.code} />
              <div><p className="heading text-xl">{p.code}</p><p className="text-sm text-muted">{p.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-sm text-muted">{c.note}</p>
    </section>
  );
}
