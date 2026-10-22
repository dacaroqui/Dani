import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { BRAND, FAMILY, type FamilyName } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Teselación de ondas: pieza de marca aprobada. Filas de teselas curvas en
 * los cuatro colores (verde claro, lavanda, violeta profundo, verde oscuro)
 * que encajan borde con borde: la costura en S entre teselas de una fila es
 * continua y el desplazamiento de la costura se hereda de fila en fila, así
 * el patrón fluye en diagonal. Como la frontera entre filas es recta, las
 * filas pueden desplazarse lateralmente sin romper el encaje.
 *
 * Regla de textura: cada tesela lleva un degradado suave de su familia
 * (claro arriba, profundo abajo); el grano lo aporta `.grain` en el
 * contenedor.
 *
 * Animación: las filas se desplazan en direcciones alternas — por inercia
 * (vaivén lento) y porque el usuario baja la página (scrub). Sin movimiento
 * el teselado ya es la pieza completa, legible en estático.
 */

export const ONDA_PALETTE: readonly FamilyName[] = ["mint", "lavender", "violet", "green"];

// Geometría de la tesela de banda (unidades SVG).
export const ONDA_TW = 84; // anchura de tesela
export const ONDA_TH = 64; // altura de fila
const ONDA_DRIFT = 28; // deriva horizontal de la costura de arriba abajo
const ONDA_AMP = 16; // amplitud del bulge de la S
const DESIGN_W = 1440; // anchura de diseño del panel
const OVERSCAN = 3; // teselas extra a cada lado para cubrir los desplazamientos

// Geometría de la tesela-tarjeta: curva en S suave y sin deriva vertical,
// para que la tinta de cada tesela cubra siempre la celda de su texto.
export const CARD_TW = 100;
export const CARD_TH = 120;
const CARD_DRIFT = 0;
const CARD_AMP = 6;

function sSeam(x: number, y: number, th: number, drift: number, amp: number): string {
  return `C ${x - amp} ${y + th * 0.34} ${x + drift + amp} ${y + th * 0.66} ${x + drift} ${y + th}`;
}

function sSeamUp(x: number, y: number, th: number, drift: number, amp: number): string {
  return `C ${x + amp} ${y - th * 0.34} ${x - drift - amp} ${y - th * 0.66} ${x - drift} ${y - th}`;
}

/** Tesela entre dos costuras en S: de (x,y) a (x+DRIFT, y+TH) y su paralela. */
export function ondaTilePath(x: number, y: number): string {
  return [
    `M ${x} ${y}`,
    sSeam(x, y, ONDA_TH, ONDA_DRIFT, ONDA_AMP),
    `L ${x + ONDA_TW + ONDA_DRIFT} ${y + ONDA_TH}`,
    sSeamUp(x + ONDA_TW + ONDA_DRIFT, y + ONDA_TH, ONDA_TH, ONDA_DRIFT, ONDA_AMP),
    "Z",
  ].join(" ");
}

/** Tesela-tarjeta (curva suave) entre dos costuras. */
export function ondaCardTilePath(x: number, y: number): string {
  return [
    `M ${x} ${y}`,
    sSeam(x, y, CARD_TH, CARD_DRIFT, CARD_AMP),
    `L ${x + CARD_TW + CARD_DRIFT} ${y + CARD_TH}`,
    sSeamUp(x + CARD_TW + CARD_DRIFT, y + CARD_TH, CARD_TH, CARD_DRIFT, CARD_AMP),
    "Z",
  ].join(" ");
}

const mod4 = (n: number) => ((n % 4) + 4) % 4;

/** Defs de degradados por familia (verticales, suaves). Una por SVG. La
 * variante "deep" concentra el tono profundo abajo: es la zona de texto de
 * las teselas-tarjeta y garantiza el contraste AA. */
export function FamilyGradientDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      {(Object.keys(FAMILY) as FamilyName[]).map((name) => (
        <linearGradient key={name} id={`${idPrefix}-${name}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={FAMILY[name].light} />
          <stop offset="0.45" stopColor={FAMILY[name].base} />
          <stop offset="1" stopColor={FAMILY[name].deep} />
        </linearGradient>
      ))}
      {(Object.keys(FAMILY) as FamilyName[]).map((name) => (
        <linearGradient
          key={`${name}-deep`}
          id={`${idPrefix}-${name}-deep`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0" stopColor={FAMILY[name].light} />
          <stop offset="0.3" stopColor={FAMILY[name].base} />
          <stop offset="0.72" stopColor={FAMILY[name].deep} />
          <stop offset="1" stopColor={FAMILY[name].deepest} />
        </linearGradient>
      ))}
    </defs>
  );
}

export const familyFill = (idPrefix: string, name: FamilyName, deep = false) =>
  `url(#${idPrefix}-${name}${deep ? "-deep" : ""})`;

export function OndasPanel({
  rows = 7,
  className,
  animate = true,
}: {
  rows?: number;
  className?: string | undefined;
  animate?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const idPrefix = useId().replace(/[:]/g, "");

  const filas = useMemo(() => {
    return Array.from({ length: rows }, (_, j) => {
      // La deriva acumulada j*DRIFT empuja el inicio de la fila a la derecha;
      // se compensan teselas enteras para que el borde izquierdo nunca abra
      // una cuña de fondo (visible con muchas filas, p. ej. el hero).
      const startX =
        j * ONDA_DRIFT - OVERSCAN * ONDA_TW - Math.ceil((j * ONDA_DRIFT) / ONDA_TW) * ONDA_TW;
      const tilesPerRow = Math.ceil((DESIGN_W - startX) / ONDA_TW) + OVERSCAN;
      return {
        j,
        y: j * ONDA_TH,
        tiles: Array.from({ length: tilesPerRow }, (_, i) => ({
          x: startX + i * ONDA_TW,
          family: ONDA_PALETTE[mod4(Math.round(startX / ONDA_TW) + i + j * 2)] as FamilyName,
        })),
      };
    });
  }, [rows]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tweens: gsap.core.Tween[] = [];
      // Vaivén propio: cada fila deriva en dirección alterna.
      q("[data-onda-idle]").forEach((row, j) => {
        tweens.push(
          gsap.to(row, {
            x: j % 2 === 0 ? 16 : -16,
            duration: 5.5 + (j % 3) * 1.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          }),
        );
      });
      // Y porque el usuario baja: desplazamiento mayor, también alterno.
      q("[data-onda-scroll]").forEach((row, j) => {
        tweens.push(
          gsap.fromTo(
            row,
            { x: j % 2 === 0 ? -34 : 34 },
            {
              x: j % 2 === 0 ? 34 : -34,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          ),
        );
      });
      return () => {
        for (const t of tweens) {
          t.scrollTrigger?.kill();
          t.kill();
        }
      };
    });
    return () => mm.revert();
  }, [animate]);

  const h = rows * ONDA_TH;
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${DESIGN_W} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block", className)}
      aria-hidden
    >
      <FamilyGradientDefs idPrefix={idPrefix} />
      {filas.map((fila) => (
        <g key={fila.j} data-onda-scroll>
          <g data-onda-idle>
            {fila.tiles.map((t) => (
              <path key={t.x} d={ondaTilePath(t.x, fila.y)} fill={familyFill(idPrefix, t.family)} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * Bloque de teselas-tarjeta para las tarjetas de producto de la línea de
 * inglés: las tarjetas SON la teselación — teselas en S entrelazadas borde
 * con borde en los cuatro colores, degradado + grano (lo aporta el
 * contenedor). Las filas van sin desplazamiento entre sí para que cada
 * celda de texto coincida con su tesela. `preserveAspectRatio="none"`
 * estira la geometría sin desalinear tesela y celda.
 */
export function OndaCardBlock({
  cols,
  rows,
  className,
}: {
  cols: number;
  rows: number;
  className?: string | undefined;
}) {
  const idPrefix = useId().replace(/[:]/g, "");
  const w = cols * CARD_TW;
  const h = rows * CARD_TH;
  const filas = useMemo(
    () =>
      Array.from({ length: rows }, (_, j) => ({
        j,
        y: j * CARD_TH,
        tiles: Array.from({ length: cols }, (_, i) => ({
          x: i * CARD_TW,
          family: ONDA_PALETTE[(j * cols + i) % 4] as FamilyName,
        })),
      })),
    [cols, rows],
  );
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={cn("block", className)}
      aria-hidden
    >
      <FamilyGradientDefs idPrefix={idPrefix} />
      {filas.map((fila) =>
        fila.tiles.map((t) => (
          <path
            key={`${fila.j}-${t.x}`}
            d={ondaCardTilePath(t.x, fila.y)}
            fill={familyFill(idPrefix, t.family, true)}
          />
        )),
      )}
    </svg>
  );
}
