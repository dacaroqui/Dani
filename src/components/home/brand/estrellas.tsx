import { useId } from "react";
import { DANI_STAR_UNIT_D } from "@/components/home/brand/dani-star";

/**
 * Banda de Interactions in English: patrón SVG reutilizable. Grilla
 * regular de estrellas partidas idénticas (misma orientación, mismo
 * paso), sobre papel #F2F2F2. Tres combinaciones de paleta que
 * alternan: sólido + degradado más saturado que el mockup. Sin
 * contornos, grano sutil encima.
 */

const STEP = 200;
const RADIUS = 92;
const TILE_W = STEP * 3;
const TILE_H = STEP * 2;

const COMBOS = [
  { solid: "#60568B", grad: "g1" },
  { solid: "#347356", grad: "g2" },
  { solid: "#9084DA", grad: "g3" },
] as const;

export function EstrellasPanel({ className }: { className?: string | undefined }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = `est-${raw}`;

  return (
    <svg
      viewBox="0 0 1600 400"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <path id={`${p}-st`} d={DANI_STAR_UNIT_D} />
        <clipPath id={`${p}-ul`} clipPathUnits="objectBoundingBox">
          <polygon points="0,0 1,0 0,1" transform="translate(-0.03,-0.03)" />
        </clipPath>
        <clipPath id={`${p}-lr`} clipPathUnits="objectBoundingBox">
          <polygon points="1,0 1,1 0,1" transform="translate(0.03,0.03)" />
        </clipPath>
        {/* Degradados objeto: mint y lavanda dominan más tiempo (más croma). */}
        <linearGradient
          id={`${p}-g1`}
          gradientUnits="objectBoundingBox"
          x1="0.15"
          y1="0.85"
          x2="0.85"
          y2="0.3"
        >
          <stop offset="0" stopColor="#9084DA" />
          <stop offset="0.4" stopColor="#9084DA" />
          <stop offset="1" stopColor="#D1F1AE" />
        </linearGradient>
        <linearGradient
          id={`${p}-g2`}
          gradientUnits="objectBoundingBox"
          x1="0.15"
          y1="0.85"
          x2="0.85"
          y2="0.3"
        >
          <stop offset="0" stopColor="#D1F1AE" />
          <stop offset="0.45" stopColor="#9084DA" />
          <stop offset="1" stopColor="#9084DA" />
        </linearGradient>
        <linearGradient
          id={`${p}-g3`}
          gradientUnits="objectBoundingBox"
          x1="0.15"
          y1="0.85"
          x2="0.85"
          y2="0.3"
        >
          <stop offset="0" stopColor="#60568B" />
          <stop offset="0.35" stopColor="#347356" />
          <stop offset="1" stopColor="#347356" />
        </linearGradient>
        <filter id={`${p}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.09" />
          </feComponentTransfer>
        </filter>
        <pattern id={`${p}-pat`} width={TILE_W} height={TILE_H} patternUnits="userSpaceOnUse">
          <rect width={TILE_W} height={TILE_H} fill="#F2F2F2" />
          {Array.from({ length: 2 }, (_, j) =>
            Array.from({ length: 3 }, (_, i) => {
              const combo = COMBOS[(i + j) % 3] as (typeof COMBOS)[number];
              const x = STEP / 2 + i * STEP;
              const y = STEP / 2 + j * STEP;
              return (
                <g key={`${j}-${i}`} transform={`translate(${x} ${y}) scale(${RADIUS})`}>
                  <use href={`#${p}-st`} clipPath={`url(#${p}-ul)`} fill={combo.solid} />
                  <use
                    href={`#${p}-st`}
                    clipPath={`url(#${p}-lr)`}
                    fill={`url(#${p}-${combo.grad})`}
                  />
                </g>
              );
            }),
          )}
        </pattern>
      </defs>
      <rect width="1600" height="400" fill={`url(#${p}-pat)`} />
      <rect width="1600" height="400" filter={`url(#${p}-grain)`} />
    </svg>
  );
}
