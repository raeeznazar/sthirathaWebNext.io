import { useId, type ReactElement } from "react";

import type { FestivalId } from "@/lib/festivals";

/** Hand-authored decorative SVGs. All are aria-hidden by their wrappers. */

export function SantaHat(): ReactElement {
  return (
    <svg viewBox="0 0 120 100" fill="none" focusable="false">
      <path d="M12 80C14 34 52 6 92 22 84 38 86 60 100 80Z" fill="#d4262f" />
      <path d="M26 74C28 44 50 22 78 24 62 34 56 56 62 76Z" fill="#ec5560" opacity="0.55" />
      <rect x="6" y="72" width="108" height="24" rx="12" fill="#fff" />
      <rect x="6" y="88" width="108" height="8" rx="4" fill="#e3e7ee" />
      <circle cx="98" cy="24" r="12" fill="#fff" />
      <circle cx="102" cy="28" r="6" fill="#e3e7ee" opacity="0.7" />
    </svg>
  );
}

function starPoints(cx: number, cy: number, outer: number, inner: number): string {
  return Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 5) * index - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
}

export function CrescentStar(): ReactElement {
  const maskId = useId();
  return (
    <svg viewBox="0 0 100 100" fill="none" focusable="false">
      <defs>
        <mask id={maskId}>
          <rect width="100" height="100" fill="#fff" />
          <circle cx="62" cy="42" r="30" fill="#000" />
        </mask>
      </defs>
      <circle cx="46" cy="54" r="38" fill="#f2b705" mask={`url(#${maskId})`} />
      <polygon points={starPoints(76, 28, 13, 5.5)} fill="#f2b705" />
      <polygon points={starPoints(88, 56, 6, 2.6)} fill="#f8d56b" />
    </svg>
  );
}

function petals(
  count: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  offset = 0,
): ReactElement[] {
  return Array.from({ length: count }, (_, index) => (
    <ellipse
      key={`${fill}-${cy}-${index}`}
      cx="50"
      cy={cy}
      rx={rx}
      ry={ry}
      fill={fill}
      transform={`rotate(${offset + (index * 360) / count} 50 50)`}
    />
  ));
}

/** A pookalam: the flower carpet laid out for Onam. */
export function Pookalam(): ReactElement {
  return (
    <svg viewBox="0 0 100 100" fill="none" focusable="false">
      <circle cx="50" cy="50" r="48" fill="#166534" />
      {petals(18, 15, 6, 12, "#f59e0b")}
      {petals(18, 19, 4, 8, "#fff7e6", 10)}
      {petals(12, 29, 6, 9, "#dc2626")}
      {petals(12, 33, 3.5, 6, "#fde047", 15)}
      <circle cx="50" cy="50" r="12" fill="#f97316" />
      <circle cx="50" cy="50" r="6" fill="#fde047" />
    </svg>
  );
}

function Blossom({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }): ReactElement {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-7"
          rx="4.6"
          ry="7.5"
          fill="#facc15"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r="3" fill="#b45309" />
    </g>
  );
}

/** Konna (golden shower) blossoms, the flower of Vishu. */
export function KonnaBlossoms(): ReactElement {
  return (
    <svg viewBox="0 0 100 100" fill="none" focusable="false">
      <path
        d="M10 8C40 4 62 22 66 52 68 68 66 80 62 92"
        stroke="#4d7c0f"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path d="M34 14C48 28 52 44 50 62" stroke="#4d7c0f" strokeWidth="2.8" strokeLinecap="round" />
      <Blossom cx={24} cy={16} scale={1.5} />
      <Blossom cx={52} cy={32} scale={1.6} />
      <Blossom cx={46} cy={62} scale={1.45} />
      <Blossom cx={72} cy={58} scale={1.6} />
      <Blossom cx={66} cy={86} scale={1.4} />
    </svg>
  );
}

const FIREWORK_COLORS = ["#f5c518", "#ec4899", "#22d3ee"];

/** A firework burst for New Year. */
export function Firework(): ReactElement {
  return (
    <svg viewBox="0 0 100 100" fill="none" focusable="false">
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 12;
        const inner = 12;
        const outer = index % 2 === 0 ? 40 : 30;
        const color = FIREWORK_COLORS[index % FIREWORK_COLORS.length];
        return (
          <g key={index}>
            <line
              x1={50 + inner * Math.cos(angle)}
              y1={50 + inner * Math.sin(angle)}
              x2={50 + outer * Math.cos(angle)}
              y2={50 + outer * Math.sin(angle)}
              stroke={color}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle
              cx={50 + (outer + 8) * Math.cos(angle)}
              cy={50 + (outer + 8) * Math.sin(angle)}
              r="4"
              fill={color}
            />
          </g>
        );
      })}
      <circle cx="50" cy="50" r="5" fill="#fff" />
    </svg>
  );
}

/** Santa Claus, head and shoulders. */
export function Santa(): ReactElement {
  return (
    <svg viewBox="0 0 100 110" fill="none" focusable="false">
      <circle cx="50" cy="62" r="27" fill="#f8cfae" />
      <circle cx="35" cy="66" r="5" fill="#f4a9a0" opacity="0.7" />
      <circle cx="65" cy="66" r="5" fill="#f4a9a0" opacity="0.7" />
      <path d="M17 58C12 106 88 106 83 58 74 82 26 82 17 58Z" fill="#fff" />
      <path
        d="M28 68C37 58 46 62 50 69 54 62 63 58 72 68 63 79 37 79 28 68Z"
        fill="#fff"
        stroke="#e3e7ee"
      />
      <circle cx="50" cy="63" r="5.5" fill="#f1968f" />
      <circle cx="39" cy="53" r="2.8" fill="#1f2937" />
      <circle cx="61" cy="53" r="2.8" fill="#1f2937" />
      <path
        d="M31 47Q38 42 45 46M55 46Q62 42 69 47"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path d="M20 46C20 14 64 2 82 26 74 22 72 34 80 46Z" fill="#d4262f" />
      <rect x="15" y="40" width="70" height="14" rx="7" fill="#fff" />
      <circle cx="82" cy="24" r="9" fill="#fff" />
    </svg>
  );
}

export const CORNER_ART: Record<FestivalId, () => ReactElement> = {
  newYear: Firework,
  christmas: SantaHat,
  ramadan: CrescentStar,
  eid: CrescentStar,
  onam: Pookalam,
  vishu: KonnaBlossoms,
};
