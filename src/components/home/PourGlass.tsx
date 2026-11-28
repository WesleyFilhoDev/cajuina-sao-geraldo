import type { CSSProperties, Ref } from "react";
import styles from "./PourSection.module.css";

/** Facetas do copo americano: x no topo e na base de cada risco claro. */
const FACETS: Array<[number, number]> = [
  [20.9, 37.2],
  [38.2, 50.9],
  [66.2, 73.1],
  [100, 100],
  [133.8, 126.9],
  [161.8, 149.1],
  [179.1, 162.8],
];

const FOAM: Array<[number, number]> = [
  [34, 4],
  [52, 5],
  [70, 4.4],
  [90, 5.4],
  [110, 4.6],
  [128, 5.2],
  [146, 4.2],
  [164, 4.8],
];

/** Bolhas do gás: posição, raio, atraso e duração (s). */
const BUBBLES: Array<{ cx: number; r: number; delay: number; duration: number }> = [
  { cx: 62, r: 2.2, delay: 0, duration: 2.6 },
  { cx: 84, r: 1.6, delay: -0.4, duration: 2.2 },
  { cx: 101, r: 2.6, delay: -1.1, duration: 2.6 },
  { cx: 118, r: 1.8, delay: -1.6, duration: 3 },
  { cx: 136, r: 2.2, delay: -0.7, duration: 2.4 },
  { cx: 74, r: 1.4, delay: -2, duration: 2.6 },
  { cx: 128, r: 1.6, delay: -1.3, duration: 2.8 },
  { cx: 92, r: 2, delay: -0.2, duration: 3.2 },
];

/** Nível inicial do líquido (copo cheio), em unidades do viewBox. */
const FULL_SURFACE_Y = 77;

type PourGlassProps = {
  liquidRef: Ref<SVGRectElement>;
  liquidClipRef: Ref<SVGRectElement>;
  surfaceRef: Ref<SVGEllipseElement>;
  foamRef: Ref<SVGGElement>;
};

/**
 * Copo americano em SVG. A cena do copo move o nível do líquido
 * direto nos atributos destes elementos.
 */
export function PourGlass({ liquidRef, liquidClipRef, surfaceRef, foamRef }: PourGlassProps) {
  return (
    <svg
      className={styles.glassSvg}
      viewBox="0 0 200 254"
      role="img"
      aria-label="Copo americano com refrigerante São Geraldo Caju"
    >
      <defs>
        <clipPath id="sg-copo-dentro">
          <path d="M18 12 L182 12 L160 228 L40 228 Z" />
        </clipPath>
        <clipPath id="sg-copo-liquido">
          <rect ref={liquidClipRef} x="0" y={FULL_SURFACE_Y} width="200" height="180" />
        </clipPath>
        <linearGradient id="sg-copo-gradiente" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C38F10" />
          <stop offset="0.45" stopColor="#F2CF4C" />
          <stop offset="1" stopColor="#D4A21A" />
        </linearGradient>
      </defs>

      <path d="M12 8 L188 8 L164 246 Q100 254 36 246 Z" fill="rgba(255,255,255,0.4)" />

      <g clipPath="url(#sg-copo-dentro)">
        <rect
          ref={liquidRef}
          x="0"
          y={FULL_SURFACE_Y}
          width="200"
          height="153"
          fill="url(#sg-copo-gradiente)"
        />
        <g clipPath="url(#sg-copo-liquido)">
          {BUBBLES.map((bubble) => (
            <circle
              key={bubble.cx}
              className={styles.bubble}
              cx={bubble.cx}
              cy="224"
              r={bubble.r}
              fill="#FFF6D0"
              style={
                {
                  animationDelay: `${bubble.delay}s`,
                  animationDuration: `${bubble.duration}s`,
                } as CSSProperties
              }
            />
          ))}
        </g>
        <ellipse ref={surfaceRef} cx="100" cy={FULL_SURFACE_Y} rx="75.4" ry="4" fill="#F7DC77" />
        <g ref={foamRef} transform={`translate(0 ${FULL_SURFACE_Y})`}>
          <rect x="0" y="-6" width="200" height="7" fill="#FFF8E6" opacity="0.95" />
          {FOAM.map(([cx, r]) => (
            <circle key={cx} cx={cx} cy="-5" r={r} fill="#FFF8E6" />
          ))}
        </g>
      </g>

      {/* Fundo grosso do copo */}
      <path
        d="M38 230 Q100 236 162 230 L164 246 Q100 254 36 246 Z"
        fill="rgba(200,215,205,0.5)"
        stroke="rgba(30,50,40,0.3)"
        strokeWidth="1.2"
      />

      {FACETS.map(([top, bottom]) => (
        <g key={top}>
          <path
            d={`M${top} 56 L${bottom} 226`}
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            d={`M${(top + 3.2).toFixed(1)} 56 L${(bottom + 2.4).toFixed(1)} 226`}
            stroke="rgba(30,50,40,0.16)"
            strokeWidth="1.2"
            fill="none"
          />
        </g>
      ))}

      <path d="M16.2 50 Q100 58 183.8 50" stroke="rgba(30,50,40,0.35)" strokeWidth="1.5" fill="none" />
      <path
        d="M24 22 L42 222"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 8 L36 246 Q100 254 164 246 L188 8"
        stroke="rgba(30,50,40,0.5)"
        strokeWidth="2.2"
        fill="none"
        strokeLinejoin="round"
      />
      <ellipse cx="100" cy="8" rx="88" ry="5" fill="none" stroke="rgba(30,50,40,0.45)" strokeWidth="2" />
    </svg>
  );
}
