/** Shared palette + "hand-drawn" filter so inline SVG diagrams match the ink line-sketch illustrations. */
export const INK = "#2b2420";
export const ACCENT = "#a8684a";
export const SKETCH_PAPER = "#e9e2d5";
export const SKETCH_FILL = "#f3eee5";

export function SketchFilter({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  );
}
