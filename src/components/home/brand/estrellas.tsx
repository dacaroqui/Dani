import { useEffect, useId, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { DANI_STAR_GRAD_D, DANI_STAR_SOLID_D } from "@/components/home/brand/dani-star";

/**
 * Banda-teselado de la estrella Dani partida: reemplaza las ondas en la
 * cabecera de Interactions in English. Estrellas cóncavas de 4 puntas en
 * retícula cuadrada regular — las puntas rozan las cinturas vecinas —,
 * cada una partida en diagonal como el símbolo. Pocos tonos, todos de la
 * paleta exacta: violeta #60568B + lavanda, y verde #347356 + verde claro,
 * sobre papel #F2F2F2; una de cada ~11 lleva el degradado completo del
 * logo (verde → lavanda). Los tonos claros de cada mitad fluyen suave a lo
 * largo de la banda (degradado en espacio de banda, no por estrella) y el
 * grano lo aporta `.grain` en el contenedor. Planas, sin contornos.
 *
 * Movimiento sobrio: cada estrella rota ±3° (sentidos alternos) porque el
 * usuario baja la página. Sin reduced-motion la retícula ya está completa.
 */

const CELL = 92; // lado de celda = diámetro de la estrella: las puntas se tocan
const ROWS = 3;
const COLS = 40;

export function EstrellasPanel({ className }: { className?: string | undefined }) {
  const ref = useRef<SVGSVGElement>(null);
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const lavId = `est-lav-${raw}`;
  const mintId = `est-mint-${raw}`;
  const logoId = `est-logo-${raw}`;
  const W = COLS * CELL;
  const H = ROWS * CELL;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        el.querySelectorAll("[data-spin]"),
        { rotation: (i: number) => (i % 2 ? 3 : -3) },
        {
          rotation: (i: number) => (i % 2 ? -3 : 3),
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Los tonos claros fluyen suave de izquierda a derecha: una sola
            luz recorre la banda en vez de rayar cada estrella. */}
        <linearGradient id={lavId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
          <stop offset="0" stopColor="#ADA5E2" />
          <stop offset="1" stopColor="#9084DA" />
        </linearGradient>
        <linearGradient id={mintId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
          <stop offset="0" stopColor="#D1F1AE" />
          <stop offset="1" stopColor="#BDE89B" />
        </linearGradient>
        <linearGradient id={logoId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H}>
          <stop offset="0" stopColor="#347356" />
          <stop offset="0.45" stopColor="#A9D49C" />
          <stop offset="0.68" stopColor="#D1F1AE" />
          <stop offset="1" stopColor="#9084DA" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#F2F2F2" />
      {Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: COLS }, (_, c) => {
          const i = r * COLS + c;
          const accent = i % 11 === 5;
          const violet = (r + c) % 2 === 0;
          const solid = accent || violet ? "#60568B" : "#347356";
          const grad = accent ? `url(#${logoId})` : violet ? `url(#${lavId})` : `url(#${mintId})`;
          return (
            <g
              key={i}
              transform={`translate(${c * CELL + CELL / 2} ${r * CELL + CELL / 2}) rotate(${violet ? 0 : 90})`}
            >
              <g data-spin style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <path d={DANI_STAR_SOLID_D} fill={solid} />
                <path d={DANI_STAR_GRAD_D} fill={grad} />
              </g>
            </g>
          );
        }),
      )}
    </svg>
  );
}
