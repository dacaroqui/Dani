import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Geometría aprobada (gen.py): estrella de 4 puntas en los ejes
 * diagonales, lados cóncavos cúbicos (k=0.22), partida UL / LR con un
 * corte limpio. Coordenadas unidad (puntas en ±√2/2); quien la pinte
 * en un viewBox −50..50 la escala ×65.
 */

export const DANI_STAR_UNIT_D =
  "M0.707107,-0.707107 C0.155563,-0.155563 0.155563,0.155563 0.707107,0.707107 C0.155563,0.155563 -0.155563,0.155563 -0.707107,0.707107 C-0.155563,0.155563 -0.155563,-0.155563 -0.707107,-0.707107 C-0.155563,-0.155563 0.155563,-0.155563 0.707107,-0.707107Z";

/** Misma estrella en el viewBox −50..50 (escala 65). */
export const DANI_STAR_D =
  "M45.962,-45.962 C10.112,-10.112 10.112,10.112 45.962,45.962 C10.112,10.112 -10.112,10.112 -45.962,45.962 C-10.112,10.112 -10.112,-10.112 -45.962,-45.962 C-10.112,-10.112 10.112,-10.112 45.962,-45.962Z";

/** @deprecated Mitades: usar clips UL/LR sobre DANI_STAR_D. Se conserva el
 *  path completo para consumidores que pintan el símbolo de un trazo. */
export const DANI_STAR_SOLID_D = DANI_STAR_D;
export const DANI_STAR_GRAD_D = DANI_STAR_D;

const HALF_STYLE = { transformBox: "fill-box", transformOrigin: "center" } as const;

export function StarSplitClips({ id }: { id: string }) {
  return (
    <>
      <clipPath id={`${id}-ul`} clipPathUnits="objectBoundingBox">
        <polygon points="0,0 1,0 0,1" transform="translate(-0.03,-0.03)" />
      </clipPath>
      <clipPath id={`${id}-lr`} clipPathUnits="objectBoundingBox">
        <polygon points="1,0 1,1 0,1" transform="translate(0.03,0.03)" />
      </clipPath>
    </>
  );
}

function StarGrain({ id }: { id: string }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.9"
        numOctaves="3"
        seed="4"
        stitchTiles="stitch"
        result="n"
      />
      <feColorMatrix type="saturate" values="0" result="g" />
      <feComponentTransfer in="g" result="a">
        <feFuncA type="table" tableValues="0 0.09" />
      </feComponentTransfer>
      <feComposite in="a" in2="SourceGraphic" operator="in" />
    </filter>
  );
}

/** Silueta de apoyo detrás de las mitades: misma geometría, un poco mayor. */
const STAR_BASE_SCALE = 1.24;

/**
 * Las dos mitades como paths independientes (bbox ajustada → transform-origin
 * correcto). Pensado para animar: GSAP puede desplazar/rotar cada mitad.
 * `baseFill` pinta una silueta rellena (sin trazo) detrás, para que el
 * símbolo no se pierda sobre círculos, columnas o el mapa del hero.
 */
export function DaniStarHalves({
  gradId,
  solidFill = "#60568B",
  withGrain = true,
  baseFill,
}: {
  gradId: string;
  solidFill?: string;
  withGrain?: boolean;
  /** Relleno de la silueta de apoyo. Si se omite, no se pinta. */
  baseFill?: string;
}) {
  const grainId = `${gradId}-grain`;
  const clipId = `${gradId}-clip`;
  return (
    <>
      <StarSplitClips id={clipId} />
      {withGrain ? <StarGrain id={grainId} /> : null}
      {baseFill ? (
        <g data-star-base transform={`scale(${STAR_BASE_SCALE})`}>
          <path d={DANI_STAR_D} fill={baseFill} />
        </g>
      ) : null}
      <path
        d={DANI_STAR_D}
        fill={solidFill}
        clipPath={`url(#${clipId}-ul)`}
        data-star-solid
        data-half-solid
        style={HALF_STYLE}
      />
      <path
        d={DANI_STAR_D}
        fill={`url(#${gradId})`}
        clipPath={`url(#${clipId}-lr)`}
        data-star-grad
        data-half-grad
        style={HALF_STYLE}
      />
      {withGrain ? (
        <path
          d={DANI_STAR_D}
          clipPath={`url(#${clipId}-lr)`}
          filter={`url(#${grainId})`}
          fill="#60568B"
          opacity="0.35"
        />
      ) : null}
    </>
  );
}

/** Degradado de la mitad viva: mint → lavanda, más saturado que el mockup. */
export function GreenGradientDefs({ id }: { id: string }) {
  return (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1="-45.5"
      y1="45.5"
      x2="48.75"
      y2="19.5"
    >
      <stop offset="0" stopColor="#D1F1AE" />
      <stop offset="0.35" stopColor="#9084DA" />
      <stop offset="1" stopColor="#60568B" />
    </linearGradient>
  );
}

export function DaniStar({
  className,
  withGrain = true,
  mono,
}: {
  className?: string;
  withGrain?: boolean;
  /** Color único para ambas mitades (p. ej. blanco sobre fondos oscuros). */
  mono?: string;
}) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `dstar-${raw}`;
  const clipId = `dstarclip-${raw}`;
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      {mono ? <StarSplitClips id={clipId} /> : <GreenGradientDefs id={gradId} />}
      {mono ? (
        <>
          <path
            d={DANI_STAR_D}
            fill={mono}
            clipPath={`url(#${clipId}-ul)`}
            data-star-solid
            style={HALF_STYLE}
          />
          <path
            d={DANI_STAR_D}
            fill={mono}
            clipPath={`url(#${clipId}-lr)`}
            data-star-grad
            style={HALF_STYLE}
          />
        </>
      ) : (
        <DaniStarHalves gradId={gradId} withGrain={withGrain} />
      )}
    </svg>
  );
}

/** Lockup horizontal: símbolo + nombre en la tipografía de títulos. */
export function DaniStarLockup({
  className,
  starClassName,
  nameClassName,
}: {
  className?: string;
  starClassName?: string;
  nameClassName?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <DaniStar className={cn("h-9 w-auto", starClassName)} withGrain={false} />
      <span
        className={cn(
          "font-titulo text-lg font-bold leading-none tracking-tight text-brand-violet",
          nameClassName,
        )}
      >
        Dani Jiménez
      </span>
    </span>
  );
}

const TESSEL_ROTATIONS = [0, 90, 180, 270] as const;

/**
 * Teselado del símbolo (lógica de módulos repetidos, como la banda). Se usa
 * como marca de agua a opacidad baja detrás de la foto de Dani.
 */
export function StarField({
  className,
  cell = 120,
  fill = "#60568B",
}: {
  className?: string;
  /** Tamaño de celda en px del viewBox. */
  cell?: number;
  fill?: string;
}) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = `dani-star-${raw}`;
  const cols = 12;
  const rows = 8;
  const w = cols * cell;
  const h = rows * cell;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <path id={id} d={DANI_STAR_D} />
      </defs>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const x = c * cell + (r % 2 ? cell / 2 : 0);
          const y = r * cell;
          const rot = TESSEL_ROTATIONS[(r * cols + c) % TESSEL_ROTATIONS.length];
          return (
            <use
              key={`${r}-${c}`}
              href={`#${id}`}
              fill={fill}
              transform={`translate(${x + cell / 2} ${y + cell / 2}) rotate(${rot}) scale(${(cell / 100) * 0.82})`}
            />
          );
        }),
      )}
    </svg>
  );
}
