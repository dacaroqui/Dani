import { useEffect, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Teselación de ondas: pieza de marca aprobada. Filas de teselas curvas en
 * los cuatro colores (verde claro, lavanda, violeta profundo, verde oscuro)
 * que encajan borde con borde: la costura en S entre teselas de una fila es
 * continua y el desplazamiento de la costura se hereda de fila en fila, así
 * el patrón fluye en diagonal. Como la frontera entre filas es recta, las
 * filas pueden desplazarse lateralmente sin romper el encaje.
 *
 * Animación: las filas se desplazan en direcciones alternas — por inercia
 * (vaivén lento) y porque el usuario baja la página (scrub). Sin movimiento
 * el teselado ya es la pieza completa, legible en estático.
 */

const PALETTE = [BRAND.mint, BRAND.lavender, BRAND.violet, BRAND.green] as const;

// Geometría de la tesela (unidades SVG).
export const ONDA_TW = 84; // anchura de tesela
export const ONDA_TH = 64; // altura de fila
const ONDA_DRIFT = 28; // deriva horizontal de la costura de arriba abajo
const ONDA_AMP = 16; // amplitud del bulge de la S
const DESIGN_W = 1440; // anchura de diseño del panel
const OVERSCAN = 3; // teselas extra a cada lado para cubrir los desplazamientos

/** Tesela entre dos costuras en S: de (x,y) a (x+DRIFT, y+TH) y su paralela. */
export function ondaTilePath(x: number, y: number): string {
  return [
    `M ${x} ${y}`,
    `C ${x - ONDA_AMP} ${y + ONDA_TH * 0.34} ${x + ONDA_DRIFT + ONDA_AMP} ${y + ONDA_TH * 0.66} ${
      x + ONDA_DRIFT
    } ${y + ONDA_TH}`,
    `L ${x + ONDA_TW + ONDA_DRIFT} ${y + ONDA_TH}`,
    `C ${x + ONDA_TW + ONDA_DRIFT + ONDA_AMP} ${y + ONDA_TH * 0.66} ${x + ONDA_TW - ONDA_AMP} ${
      y + ONDA_TH * 0.34
    } ${x + ONDA_TW} ${y}`,
    "Z",
  ].join(" ");
}

const mod4 = (n: number) => ((n % 4) + 4) % 4;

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

  const filas = useMemo(() => {
    const tilesPerRow = Math.ceil(DESIGN_W / ONDA_TW) + OVERSCAN * 2;
    return Array.from({ length: rows }, (_, j) => {
      const startX = j * ONDA_DRIFT - OVERSCAN * ONDA_TW;
      return {
        j,
        y: j * ONDA_TH,
        tiles: Array.from({ length: tilesPerRow }, (_, i) => {
          const col = i - OVERSCAN;
          return {
            x: startX + i * ONDA_TW,
            fill: PALETTE[mod4(col + j * 2)] as string,
          };
        }),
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
      {filas.map((fila) => (
        <g key={fila.j} data-onda-scroll>
          <g data-onda-idle>
            {fila.tiles.map((t) => (
              <path key={t.x} d={ondaTilePath(t.x, fila.y)} fill={t.fill} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * Marca pequeña de la teselación (iconos de tarjeta y botón de la línea de
 * inglés): bloque 2×2 de teselas encajadas borde con borde, en los cuatro
 * colores. La animación de hover la da el contenedor.
 */
export function OndaGlyph({ className }: { className?: string | undefined }) {
  const tiles = useMemo(
    () => [
      { x: 0, y: 0, fill: BRAND.green },
      { x: ONDA_TW, y: 0, fill: BRAND.lavender },
      { x: ONDA_DRIFT, y: ONDA_TH, fill: BRAND.violet },
      { x: ONDA_DRIFT + ONDA_TW, y: ONDA_TH, fill: BRAND.mint },
    ],
    [],
  );
  return (
    <svg
      viewBox={`-8 -6 ${ONDA_TW * 2 + ONDA_DRIFT + 16} ${ONDA_TH * 2 + 12}`}
      className={className}
      aria-hidden
    >
      {tiles.map((t) => (
        <path key={`${t.x}-${t.y}`} d={ondaTilePath(t.x, t.y)} fill={t.fill} />
      ))}
    </svg>
  );
}
