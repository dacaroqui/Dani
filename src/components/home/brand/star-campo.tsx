import { useId } from "react";

/**
 * Mapa detrás de la estrella del hero: módulos rectos de paleta que se
 * encajan (sin contornos, sin red). La diagonal de la estrella (x+y = 0
 * respecto al centro) parte el plano: un lado es sí (color pleno, más
 * vivo) y el otro es no (los mismos hex a menor opacidad sobre violeta).
 * Empaque generado con la semilla 7 de gen.py.
 */

const GAP = 3;

type Module = {
  x: number;
  y: number;
  w: number;
  h: number;
  yes: boolean;
  fill: "#60568B" | "#9084DA" | "#347356" | "#D1F1AE";
};

const HERO_MODULES: readonly Module[] = [
  { x: 0, y: 0, w: 100, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 100, y: 0, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 200, y: 0, w: 200, h: 200, yes: true, fill: "#9084DA" },
  { x: 400, y: 0, w: 300, h: 200, yes: true, fill: "#9084DA" },
  { x: 700, y: 0, w: 100, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 800, y: 0, w: 200, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 1000, y: 0, w: 200, h: 100, yes: true, fill: "#9084DA" },
  { x: 1200, y: 0, w: 200, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 1400, y: 0, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 1500, y: 0, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 100, y: 100, w: 100, h: 100, yes: true, fill: "#347356" },
  { x: 1000, y: 100, w: 200, h: 200, yes: false, fill: "#60568B" },
  { x: 1400, y: 100, w: 200, h: 100, yes: false, fill: "#60568B" },
  { x: 0, y: 200, w: 300, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 300, y: 200, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 400, y: 200, w: 200, h: 100, yes: true, fill: "#9084DA" },
  { x: 600, y: 200, w: 300, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 900, y: 200, w: 100, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 1200, y: 200, w: 200, h: 100, yes: false, fill: "#60568B" },
  { x: 1400, y: 200, w: 100, h: 100, yes: false, fill: "#9084DA" },
  { x: 1500, y: 200, w: 100, h: 100, yes: false, fill: "#347356" },
  { x: 300, y: 300, w: 200, h: 200, yes: true, fill: "#D1F1AE" },
  { x: 500, y: 300, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 1000, y: 300, w: 200, h: 100, yes: false, fill: "#9084DA" },
  { x: 1200, y: 300, w: 200, h: 200, yes: false, fill: "#60568B" },
  { x: 1400, y: 300, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 1500, y: 300, w: 100, h: 100, yes: false, fill: "#347356" },
  { x: 0, y: 400, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 100, y: 400, w: 100, h: 100, yes: true, fill: "#347356" },
  { x: 200, y: 400, w: 100, h: 200, yes: true, fill: "#347356" },
  { x: 500, y: 400, w: 300, h: 200, yes: true, fill: "#347356" },
  { x: 800, y: 400, w: 100, h: 200, yes: false, fill: "#9084DA" },
  { x: 900, y: 400, w: 200, h: 100, yes: false, fill: "#347356" },
  { x: 1100, y: 400, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 1400, y: 400, w: 100, h: 100, yes: false, fill: "#9084DA" },
  { x: 1500, y: 400, w: 100, h: 100, yes: false, fill: "#D1F1AE" },
  { x: 0, y: 500, w: 100, h: 200, yes: true, fill: "#9084DA" },
  { x: 100, y: 500, w: 100, h: 100, yes: true, fill: "#60568B" },
  { x: 300, y: 500, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 400, y: 500, w: 100, h: 100, yes: true, fill: "#D1F1AE" },
  { x: 900, y: 500, w: 100, h: 100, yes: false, fill: "#347356" },
  { x: 1000, y: 500, w: 100, h: 200, yes: false, fill: "#347356" },
  { x: 1100, y: 500, w: 100, h: 100, yes: false, fill: "#D1F1AE" },
  { x: 1200, y: 500, w: 200, h: 200, yes: false, fill: "#60568B" },
  { x: 1400, y: 500, w: 100, h: 100, yes: false, fill: "#9084DA" },
  { x: 1500, y: 500, w: 100, h: 200, yes: false, fill: "#9084DA" },
  { x: 100, y: 600, w: 300, h: 200, yes: true, fill: "#347356" },
  { x: 400, y: 600, w: 300, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 700, y: 600, w: 200, h: 200, yes: false, fill: "#60568B" },
  { x: 900, y: 600, w: 100, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 1100, y: 600, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 1400, y: 600, w: 100, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 0, y: 700, w: 100, h: 200, yes: true, fill: "#9084DA" },
  { x: 1000, y: 700, w: 100, h: 100, yes: false, fill: "#9084DA" },
  { x: 1100, y: 700, w: 200, h: 200, yes: false, fill: "#D1F1AE" },
  { x: 1300, y: 700, w: 100, h: 200, yes: false, fill: "#347356" },
  { x: 1500, y: 700, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 100, y: 800, w: 100, h: 100, yes: true, fill: "#9084DA" },
  { x: 200, y: 800, w: 200, h: 100, yes: true, fill: "#60568B" },
  { x: 400, y: 800, w: 200, h: 100, yes: false, fill: "#347356" },
  { x: 600, y: 800, w: 100, h: 100, yes: false, fill: "#D1F1AE" },
  { x: 700, y: 800, w: 100, h: 100, yes: false, fill: "#60568B" },
  { x: 800, y: 800, w: 200, h: 100, yes: false, fill: "#D1F1AE" },
  { x: 1000, y: 800, w: 100, h: 100, yes: false, fill: "#9084DA" },
  { x: 1400, y: 800, w: 200, h: 100, yes: false, fill: "#D1F1AE" },
];

export function StarCampo({ className }: { className?: string | undefined }) {
  const grainId = `sc-grain-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 1600 900"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id={grainId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.09" />
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width="1600" height="900" fill="#60568B" />
      {HERO_MODULES.map((m, i) => (
        <rect
          key={i}
          x={m.x + GAP}
          y={m.y + GAP}
          width={m.w - GAP * 2}
          height={m.h - GAP * 2}
          fill={m.fill}
          opacity={m.yes ? 1 : 0.38}
        />
      ))}
      <rect width="1600" height="900" filter={`url(#${grainId})`} />
    </svg>
  );
}
