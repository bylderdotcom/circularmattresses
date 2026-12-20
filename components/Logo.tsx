import { ACCENT, INK } from "./SketchDefs";

/** Logo option A: hand-drawn loop (circularity) with a pocket-spring zigzag, plus a Fraunces wordmark. */
export function LogoMark({ size = 32, id, color = INK }: { size?: number; id: string; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
      <defs>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.4" />
        </filter>
      </defs>
      <g filter={`url(#${id})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M27.5 7.5 C 20 3.5, 8 6, 5.5 16 C 3 27, 12 35.5, 21.5 34.5 C 31 33.5, 36.5 25.5, 34.5 16.5 C 33.5 12.5, 31 9.8, 28.5 8.4" stroke={color} strokeWidth="2.6" />
        <path d="M24.5 5.2 L29.2 8.1 L25.4 11.8" stroke={color} strokeWidth="2.4" />
        <path d="M16 13 L24 16.5 L16 20 L24 23.5 L16 27" stroke={ACCENT} strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif tracking-[-0.015em] ${className}`} style={{ fontWeight: 480, fontVariationSettings: '"SOFT" 50, "opsz" 48' }}>
      Circular Mattresses
    </span>
  );
}
