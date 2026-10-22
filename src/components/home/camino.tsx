import { Link } from "@tanstack/react-router";
import type { Camino as CaminoData } from "@/content";
import { ONDA_PALETTE, OndaCardTile } from "@/components/home/brand/ondas";
import { EstrellasPanel } from "@/components/home/brand/estrellas";
import {
  ModularCardTile,
  modularCardCrest,
  modularCardFamily,
} from "@/components/home/brand/modular";
import { ShiftBand } from "@/components/home/brand/shift-band";
import { cn } from "@/lib/utils";

/**
 * IMV va primero (decisión de Dani). Cada línea queda enmarcada por su
 * pieza de marca: Interacciones de Máximo Valor abre con la banda de la
 * metamorfosis — la bola persistente se transforma en la estrella Dani;
 * como llega desde Sin Pelos (violeta), la banda queda en familia violeta
 * y el momento lo da la bola, no un cruce de color — y sus tarjetas son
 * columnas modulares coronadas por el semicírculo del color vecino.
 * Interactions in English abre con el cruce de vuelta a verde (las
 * mitades de la estrella se juntan) y su cabecera tesela la estrella
 * partida en retícula; sus tarjetas son teselas en S.
 *
 * Hover: en inglés la tesela se desplaza (gesto heredado de su antigua
 * banda) y la tarjeta se expande sutil; en IMV la cresta cae dentro de la
 * tarjeta. En ambas el degradado se intensifica y aparece el cue "Ver
 * más". En táctil el cue queda visible (media hover:none).
 */

// Tinta legible por tesela (AA): papel sobre los tonos profundos de
// lavanda/violeta/verde; tinta sobre menta.
const TEXT_EN = ["text-brand-ink", "text-brand-paper", "text-brand-paper", "text-brand-paper"];
const TEXT_IX = ["text-brand-paper", "text-brand-ink", "text-brand-paper", "text-brand-paper"];

export function Camino({ camino }: { camino: CaminoData }) {
  const en = camino.id === "en";

  return (
    <section
      id={en ? "linea-ingles" : "linea-imv"}
      aria-label={camino.nombre}
      className={en ? "surface-mint text-brand-ink" : "surface-violet text-brand-paper"}
    >
      {en ? (
        <>
          {/* El cruce violeta → verde al salir de IMV: las mitades de la
              estrella se juntan (el actor aprobado, ahora en esta costura). */}
          <ShiftBand to="greens" actor="join" className="h-[200px] md:h-[268px]" />
          <div className="relative h-[152px] overflow-hidden md:h-[240px] xl:h-[320px]">
            <EstrellasPanel className="absolute inset-0 h-full w-full" />
          </div>
        </>
      ) : (
        <ShiftBand
          to="violets"
          from="violets"
          actor="ball-star"
          className="h-[300px] md:h-[420px]"
        />
      )}

      <div className="grain relative">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-10 pb-24 md:px-10 md:pt-14 md:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p
                className={cn(
                  "text-[13px] font-bold tracking-[0.28em] uppercase",
                  en ? "text-brand-green" : "text-brand-mint",
                )}
              >
                {camino.nombre}
              </p>
              <h2 className="font-titulo mt-6 max-w-[22ch] text-[clamp(2rem,9vw,3.5rem)] leading-[1.02] text-balance">
                {camino.claim}
              </h2>
              <p
                className={cn(
                  "mt-6 max-w-xl text-lg font-medium md:text-xl",
                  en ? "text-brand-violet" : "text-brand-mint",
                )}
              >
                {camino.sub}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <Link
                to={camino.testTo}
                className={cn(
                  "grain group relative inline-flex items-center gap-3 overflow-hidden rounded-xl px-8 py-4 text-sm font-bold tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-[-1deg]",
                  en ? "bg-brand-green text-brand-paper" : "bg-brand-mint text-brand-ink",
                )}
              >
                {camino.ctaTest}
              </Link>
              <Link
                to={camino.lineTo}
                className={cn(
                  "text-sm font-bold tracking-[0.2em] uppercase underline-offset-4 transition-colors hover:underline",
                  en ? "text-brand-violet" : "text-brand-paper/90",
                )}
              >
                {camino.lineLabel} →
              </Link>
            </div>
          </div>

          {/* Las tarjetas son la pieza: tesela en S (inglés) o columna
              modular coronada (IMV), con degradado + grano. Texto anclado
              abajo, sobre la zona profunda (AA). */}
          <ul className="relative mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {camino.productos.map((p, i) => (
              <li key={p.nombre}>
                <Link
                  to={camino.lineTo}
                  className={cn(
                    "grain group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl p-6 transition-transform duration-500 ease-out hover:z-10 hover:scale-[1.03] sm:h-60 md:p-7 xl:h-72",
                    (en ? TEXT_EN : TEXT_IX)[i % 4],
                  )}
                >
                  {en ? (
                    <OndaCardTile
                      family={ONDA_PALETTE[i % 4] ?? "mint"}
                      className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:translate-x-[7%]"
                    />
                  ) : (
                    <ModularCardTile
                      family={modularCardFamily(i)}
                      crest={modularCardCrest(i)}
                      className="absolute inset-0 h-full w-full"
                    />
                  )}
                  {/* El degradado se intensifica en hover. */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15"
                  />
                  <span
                    aria-hidden
                    className="absolute top-5 right-5 translate-y-1 rounded-full bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
                  >
                    Ver más →
                  </span>
                  <h3 className="font-titulo relative text-xl leading-snug">{p.nombre}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed opacity-90">{p.lede}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
