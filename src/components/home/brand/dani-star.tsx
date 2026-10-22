import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Símbolo original de la marca: estrella cóncava de 4 puntas partida en
 * diagonal. Mitad superior derecha en violeta plano; mitad inferior izquierda
 * con el degradado verde de la bola y grano sutil. La diagonal de corte pasa
 * por los dos vértices cóncavos (cinturas) de la estrella.
 */

/** Estrella completa (100×100 centrada) — para teselados y favicon. */
export const DANI_STAR_D =
  "M 0 -46 Q 13.2 -13.2 46 0 Q 13.2 13.2 0 46 Q -13.2 13.2 -46 0 Q -13.2 -13.2 0 -46 Z";

/** Mitad sólida (superior derecha), con el corte retranqueado 2px para la brecha. */
export const DANI_STAR_SOLID_D =
  "M -11 -15 Q -13.2 -13.2 0 -46 Q 13.2 -13.2 46 0 Q 13.2 13.2 15 11 Z";

/** Mitad con degradado (inferior izquierda). */
export const DANI_STAR_GRAD_D =
  "M 15 11 Q 13.2 13.2 0 46 Q -13.2 13.2 -46 0 Q -13.2 -13.2 -11 -15 Z";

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
          x="-46"
          y="-11"
          width="57"
          height="57"
          filter={`url(#${grainId})`}
          clipPath={`url(#${grainClip})`}
          opacity="0.35"
        />
      ) : null}
    </>
  );
}

export function GreenGradientDefs({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="30" y1="-10" x2="-35" y2="42">
      <stop offset="0" stopColor="#347356" />
      <stop offset="0.45" stopColor="#6B9A78" />
      <stop offset="0.75" stopColor="#A9D49C" />
      <stop offset="1" stopColor="#D1F1AE" />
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
