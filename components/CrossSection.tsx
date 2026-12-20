import type { Dictionary } from "@/content/types";
import { ACCENT, INK, SKETCH_FILL, SKETCH_PAPER, SketchFilter } from "./SketchDefs";

/**
 * Original, brand-free schematic cross-section in the site's ink line-sketch style (inline SVG, no third-party imagery).
 * Numbers in the drawing map to the localized legend below it.
 */
export function CrossSection({ dict }: { dict: Dictionary }) {
  const layers = dict.common.crossSectionLayers;
  const springs = Array.from({ length: 11 }, (_, i) => 40 + i * 52);
  return (
    <figure className="container-x py-12 md:py-20" aria-labelledby="xsec-h">
      <h2 id="xsec-h" className="heading reveal mb-8 text-3xl sm:text-4xl">{dict.common.crossSectionTitle}</h2>
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <svg viewBox="0 0 640 300" role="img" aria-label={dict.common.crossSectionAlt} className="reveal w-full rounded-2xl" style={{ background: SKETCH_PAPER }}>
          <SketchFilter id="xsec-sketch" />
          <g filter="url(#xsec-sketch)" fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* 1 ticking (quilted) */}
            <rect x="20" y="20" width="600" height="26" rx="13" fill={SKETCH_FILL} strokeWidth="2" />
            {[80, 160, 240, 320, 400, 480, 560].map((x) => <path key={`q${x}`} d={`M${x - 30} 33 q30 -9 60 0`} stroke={ACCENT} strokeWidth="1.4" />)}
            {/* 2 polyester comfort */}
            <rect x="28" y="50" width="584" height="44" rx="6" fill={SKETCH_FILL} strokeWidth="1.6" />
            <path d="M40 72 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" strokeWidth="1" opacity="0.7" />
            {/* 3 click connectors */}
            <line x1="28" y1="100" x2="612" y2="100" stroke={ACCENT} strokeDasharray="4 6" strokeWidth="1.6" />
            {springs.map((x) => <rect key={`c${x}`} x={x + 4} y="95" width="14" height="10" rx="2" fill={ACCENT} stroke={INK} strokeWidth="1.2" />)}
            {/* 4 steel pocket springs */}
            <rect x="28" y="108" width="584" height="132" rx="4" fill={SKETCH_FILL} strokeWidth="1.6" />
            {springs.map((x) => (
              <g key={`s${x}`}>
                <rect x={x - 6} y="114" width="34" height="120" rx="10" strokeWidth="1.2" opacity="0.8" />
                <path d={`M${x} 122 ${Array.from({ length: 7 }, (_, k) => `L${x + 22} ${130 + k * 14} L${x} ${137 + k * 14}`).join(" ")}`} strokeWidth="1.8" />
              </g>
            ))}
            {/* 5 polyester base */}
            <rect x="20" y="244" width="600" height="30" rx="8" fill={SKETCH_FILL} strokeWidth="2" />
            {/* floor hatching */}
            {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1={60 + i * 62} y1="286" x2={100 + i * 62} y2="286" strokeWidth="0.9" opacity="0.6" />)}
          </g>
          {/* number markers (kept crisp, outside the filter) */}
          {[33, 72, 100, 174, 259].map((y, i) => (
            <g key={y}>
              <circle cx="624" cy={y} r="11" fill={INK} />
              <text x="624" y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ol className="space-y-3">
          {layers.map((l, i) => (
            <li key={l.name} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-cream">{i + 1}</span>
              <div><p className="font-semibold">{l.name}</p><p className="text-sm text-muted">{l.detail}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-4 text-sm text-muted">{dict.common.crossSectionCaption}</figcaption>
    </figure>
  );
}
