import { Link } from "@tanstack/react-router";
import type { Camino as CaminoData } from "@/content";
import { OndasPanel, OndaCardBlock } from "@/components/home/brand/ondas";
import { ModularCardBlock } from "@/components/home/brand/modular";
import { ShiftBand } from "@/components/home/brand/shift-band";
import { cn } from "@/lib/utils";

/**
 * Cada línea queda enmarcada por su pieza de marca: Interactions in
 * English abre con la teselación de ondas (filas que se desplazan) y sus
 * tarjetas SON teselas en S entrelazadas; Interacciones de Máximo Valor
 * abre con la banda de transición — la composición modular cruza de la
 * familia verde a la violeta y la bola persistente se pliega en poliedro
 * antes de desplegarse en la banda — y sus tarjetas son columnas
 * modulares. Tipografía limpia sobre la tinta de cada tesela, sin iconos.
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
        <div className="grain relative h-[240px] overflow-hidden md:h-[360px]">
          <OndasPanel rows={8} className="absolute inset-0 h-full w-full" />
        </div>
      ) : (
        <ShiftBand to="violets" polyhedron className="h-[300px] md:h-[420px]" />
      )}

      <div className="grain relative">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-10 pb-24 md:px-10 md:pt-14 md:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p
                className={cn(
                  "text-xs font-bold tracking-[0.3em] uppercase",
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
                to="/test"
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
                  "text-xs font-semibold tracking-[0.22em] uppercase underline-offset-4 transition-colors hover:underline",
                  en ? "text-brand-violet" : "text-brand-paper/80",
                )}
              >
                {camino.lineLabel} →
              </Link>
            </div>
          </div>

          {/* Las tarjetas son la pieza: teselas en S entrelazadas (inglés)
              o columnas modulares (IMV), borde con borde, con degradado y
              grano. Texto anclado abajo, sobre la zona profunda (AA). */}
          <div className="relative mt-16 overflow-hidden rounded-2xl">
            {en ? (
              <>
                <OndaCardBlock
                  cols={1}
                  rows={4}
                  className="absolute inset-0 h-full w-full sm:hidden"
                />
                <OndaCardBlock
                  cols={2}
                  rows={2}
                  className="absolute inset-0 hidden h-full w-full sm:block xl:hidden"
                />
                <OndaCardBlock
                  cols={4}
                  rows={1}
                  className="absolute inset-0 hidden h-full w-full xl:block"
                />
              </>
            ) : (
              <>
                <ModularCardBlock
                  cols={1}
                  rows={4}
                  className="absolute inset-0 h-full w-full sm:hidden"
                />
                <ModularCardBlock
                  cols={2}
                  rows={2}
                  className="absolute inset-0 hidden h-full w-full sm:block xl:hidden"
                />
                <ModularCardBlock
                  cols={4}
                  rows={1}
                  className="absolute inset-0 hidden h-full w-full xl:block"
                />
              </>
            )}
            <ul className="grain relative grid sm:grid-cols-2 xl:grid-cols-4">
              {camino.productos.map((p, i) => (
                <li
                  key={p.nombre}
                  className={cn(
                    "flex h-44 flex-col justify-end p-6 sm:h-60 md:p-7 xl:h-72",
                    (en ? TEXT_EN : TEXT_IX)[i % 4],
                  )}
                >
                  <h3 className="font-titulo text-xl leading-snug">{p.nombre}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-90">{p.lede}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
