import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Símbolo de la marca: estrella cóncava de 4 puntas con lados muy curvos y
 * puntas afiladas (cintura estrecha, control ±6), partida en diagonal por un
 * corte limpio. Mitad superior derecha en violeta plano; mitad inferior
 * izquierda con degradado de paleta (verde oscuro → verde claro → lavanda)
 * y grano sutil. La punta sur de la mitad degradada no baja recta: se
 * convierte en una hoja que cruza el corte y apunta al sureste — el gesto
 * propio del símbolo. La diagonal de corte pasa por las dos cinturas.
 */

/** Estrella completa (100×100 centrada) — para teselados y favicon. */
export const DANI_STAR_D = "M 0 -46 Q 6 -6 46 0 Q 6 6 0 46 Q -6 6 -46 0 Q -6 -6 0 -46 Z";

/** Mitad sólida (superior derecha), con el corte retranqueado 1.6px para la brecha. */
export const DANI_STAR_SOLID_D =
  "M -13.4 -15.6 L 15.6 13.4 Q 26 3 46 0 Q 26 -3 14.5 -14.5 Q 3 -26 0 -46 Q -3 -26 -14.5 -14.5 Z";

/**
 * Mitad con degradado (inferior izquierda): la punta oeste intacta y la punta
 * sur prolongada en hoja (43.5, 35.2), que sobrepasa la línea del corte.
 */
export const DANI_STAR_GRAD_D =
  "M -15.6 -13.4 L 13.4 15.6 Q 28.5 26.8 43.5 35.2 Q 14 26 -14.5 14.5 Q -26 3 -46 0 Q -26 -3 -14.5 -14.5 Z";

function StarGrain({ id }: { id: string }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.8"
        numOctaves="2"
        stitchTiles="stitch"
        result="n"
      />
      <feColorMatrix
        in="n"
        type="matrix"
        values="0 0 0 0 0.18  0 0 0 0 0.16  0 0 0 0 0.31  0 0 0 0.55 0"
        result="c"
      />
      <feComposite in="c" in2="SourceGraphic" operator="in" />
    </filter>
  );
}

/**
 * Las dos mitades como paths independientes (bbox ajustada → transform-origin
 * correcto). Pensado para animar: GSAP puede desplazar/rotar cada mitad.
 */
export function DaniStarHalves({
  gradId,
  solidFill = "#60568B",
  withGrain = true,
}: {
  gradId: string;
  solidFill?: string;
  withGrain?: boolean;
}) {
  const grainId = `${gradId}-grain`;
  const grainClip = `${gradId}-gclip`;
  return (
    <>
      {withGrain ? (
        <>
          <StarGrain id={grainId} />
          <clipPath id={grainClip}>
            <path d={DANI_STAR_GRAD_D} />
          </clipPath>
        </>
      ) : null}
      <path
        d={DANI_STAR_SOLID_D}
        fill={solidFill}
        data-star-solid
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
      <path
        d={DANI_STAR_GRAD_D}
        fill={`url(#${gradId})`}
        data-star-grad
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
      {withGrain ? (
        <rect
          x="-47"
          y="-17"
          width="94"
          height="56"
          filter={`url(#${grainId})`}
          clipPath={`url(#${grainClip})`}
          opacity="0.35"
        />
      ) : null}
    </>
  );
}

/** Degradado de la mitad viva: fluye de la punta oeste a la hoja sureste. */
export function GreenGradientDefs({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-44" y1="1" x2="43" y2="35">
      <stop offset="0" stopColor="#347356" />
      <stop offset="0.42" stopColor="#A9D49C" />
      <stop offset="0.66" stopColor="#D1F1AE" />
      <stop offset="1" stopColor="#9084DA" />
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
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      {mono ? null : <GreenGradientDefs id={gradId} />}
      {mono ? (
        <>
          <path
            d={DANI_STAR_SOLID_D}
            fill={mono}
            data-star-solid
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <path
            d={DANI_STAR_GRAD_D}
            fill={mono}
            data-star-grad
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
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
