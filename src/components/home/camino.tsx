import { Link } from "@tanstack/react-router";
import type { Camino as CaminoData } from "@/content";
import { ONDA_PALETTE, OndaCardTile } from "@/components/home/brand/ondas";
import {
  ModularCardTile,
  modularCardCrest,
  modularCardFamily,
} from "@/components/home/brand/modular";
import { CardArt } from "@/components/site/card-art";
import { SiglaInfo } from "@/components/site/sigla-info";
import { ToolTile } from "@/components/site/tool-tile";
import { cn } from "@/lib/utils";

/**
 * IMV va primero (decisión de Dani). Cada línea abre con la composición
 * modular (columnas + círculos/semicírculos) y, en English, una banda de
 * planos, sin teselado de estrella y sin la malla de fondo. Las tarjetas IMV
 * van coronadas por la cresta; las de English siguen siendo teselas en S.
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
      data-mesh-surface={en ? "mint" : "field"}
      data-mesh-off=""
      className={en ? "surface-mint text-brand-ink" : "surface-violet text-brand-paper"}
    >
      <div className="grain relative">
        <div className="relative z-20 mx-auto max-w-[1400px] px-5 pt-20 pb-24 md:px-10 md:pt-28 md:pb-32">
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
              {camino.ctaTest && camino.testTo ? (
                <Link
                  to={camino.testTo}
                  className={cn(
                    "grain group relative inline-flex items-center gap-3 overflow-hidden rounded-xl px-8 py-4 text-sm font-bold tracking-[0.14em] uppercase",
                    en ? "bg-brand-green text-brand-paper" : "bg-brand-mint text-brand-ink",
                  )}
                >
                  {camino.ctaTest}
                </Link>
              ) : null}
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
            {camino.productos.map((p, i) => {
              const palette = p.wide ? 3 : i - camino.productos.filter((x) => x.wide).length;
              return (
              <li key={p.nombre} className={p.wide ? "sm:col-span-2" : undefined}>
                <div
                  className={cn(
                    "grain group relative z-20 flex h-[22rem] flex-col rounded-2xl p-6 sm:h-[24rem] md:p-7 xl:h-[26rem]",
                    p.wide && "sm:h-[18rem] sm:flex-row sm:items-center xl:h-[20rem]",
                    (en ? TEXT_EN : TEXT_IX)[palette % 4],
                    // La tesela menta se funde con el fondo menta de la línea:
                    // borde verde de la paleta para separarla.
                    en && (ONDA_PALETTE[palette % 4] ?? "mint") === "mint" && "ring-2 ring-brand-green/60",
                  )}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    {en ? (
                      <OndaCardTile
                        family={ONDA_PALETTE[palette % 4] ?? "mint"}
                        className="absolute inset-0 h-full w-full"
                      />
                    ) : (
                      <ModularCardTile
                        family={modularCardFamily(palette)}
                        crest={modularCardCrest(palette)}
                        className="absolute inset-0 h-full w-full"
                      />
                    )}
                  </div>
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15 group-has-[:focus-visible]:bg-brand-ink/15"
                  />
                  {p.slug === "programa" && !en ? (
                    <Link
                      to="/interacciones/programa"
                      aria-label={`Ver más: ${p.nombre}`}
                      className="absolute inset-0 z-[31] rounded-2xl outline-none"
                    />
                  ) : (
                    <Link
                      to={en ? "/ingles/$slug" : "/interacciones/$slug"}
                      params={{ slug: p.slug }}
                      aria-label={`Ver más: ${p.nombre}`}
                      className="absolute inset-0 z-[31] rounded-2xl outline-none"
                    />
                  )}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-5 right-5 z-[2] translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
                  >
                    Ver más →
                  </span>
                  <div className={cn("pointer-events-none relative z-[2] mx-auto mt-8 flex aspect-square w-[48%] max-w-[8.25rem] items-center justify-center", p.wide && "sm:mt-0 sm:ml-4 sm:w-40 sm:shrink-0")}>
                    <CardArt src={p.art} />
                  </div>
                  <div className={cn("pointer-events-none relative mt-auto min-h-[6.25rem] w-full", p.wide && "sm:mt-0 sm:pr-6")}>
                    {p.sobre ? (
                      <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-80">
                        {p.sobre}
                      </p>
                    ) : null}
                    <h3 className="font-titulo flex min-h-[3.25rem] items-center text-xl leading-snug">
                      <span className="inline-flex items-center gap-2.5">
                        <span>{p.nombre}</span>
                        {p.fullTitle ? (
                          <span className="pointer-events-auto relative z-[32]">
                            <SiglaInfo
                              sigla={p.nombre}
                              fullTitle={p.fullTitle}
                              tone={en ? "green" : "violet"}
                            />
                          </span>
                        ) : null}
                      </span>
                    </h3>
                    <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed opacity-90">
                      {p.lede}
                    </p>
                  </div>
                </div>
              </li>
            );
            })}
          </ul>
          {!en ? (
            <ToolTile
              to="/herramientas/batalla-naval"
              kicker="Dinámica de interacción"
              art="/cards/ilustracion_barquito.webp"
              title="Batalla Naval Ágil"
              lede="40 disparos, US$ 400.000 y cinco barcos escondidos. La decisión con recursos limitados, en tablero."
              cue="Jugar"
              className="mt-8"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
