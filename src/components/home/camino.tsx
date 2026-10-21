import { Link } from "@tanstack/react-router";
import type { Camino as CaminoData } from "@/content";
import { TiraModulos } from "@/components/home/tira-modulos";
import { Modulo, type ModuloBehavior } from "@/components/home/modulo";
import { tonosLavanda, tonosVerde } from "@/components/home/tonos";
import { cn } from "@/lib/utils";

/**
 * Una geometría, dos comportamientos: la línea se identifica por el nombre
 * y las palabras; el color y el carácter del módulo son código secundario.
 * curva = se adapta, conecta, se expande. pliegue = confronta y cambia de
 * dirección.
 */
export function Camino({ camino }: { camino: CaminoData }) {
  const en = camino.id === "en";
  const behavior: ModuloBehavior = en ? "curva" : "pliegue";

  return (
    <section
      aria-label={camino.nombre}
      className={en ? "bg-brand-mint text-brand-ink" : "bg-brand-violet text-brand-paper"}
    >
      <TiraModulos
        behavior={behavior}
        tones={en ? tonosVerde : tonosLavanda}
        reverse={!en}
        className="pt-8"
      />

      <div className="mx-auto max-w-[1400px] px-5 pt-10 pb-24 md:px-10 md:pt-14 md:pb-32">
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
              <Modulo
                behavior={behavior}
                tones={en ? { base: "#D0F2AE", light: "#F2F2F2", dark: "#347355" } : tonosVerde}
                className="h-5 w-5 transition-transform duration-200 group-hover:scale-125"
              />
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

        {/* Teselado compositivo: las tarjetas comparten bordes (rejilla de
            una línea) y solo el módulo de la tarjeta tocada responde:
            en inglés se expande, en Máximo Valor se pliega. */}
        <ul
          className={cn(
            "mt-16 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 xl:grid-cols-4",
            en ? "bg-brand-green/30" : "bg-brand-lavender/40",
          )}
        >
          {camino.productos.map((p) => (
            <li
              key={p.nombre}
              tabIndex={0}
              className={cn(
                "group p-6 outline-none focus-visible:ring-2 focus-visible:ring-inset",
                en
                  ? "bg-brand-paper focus-visible:ring-brand-green"
                  : "bg-brand-ink/35 focus-visible:ring-brand-mint",
              )}
            >
              <div style={{ perspective: "600px" }}>
                <Modulo
                  behavior={behavior}
                  tones={en ? tonosVerde : tonosLavanda}
                  className={cn(
                    "h-12 w-12 transition-transform duration-200 ease-out",
                    en
                      ? "group-hover:scale-125 group-focus-visible:scale-125 group-active:scale-125"
                      : "group-hover:[transform:rotate3d(1,1,0,26deg)] group-focus-visible:[transform:rotate3d(1,1,0,26deg)] group-active:[transform:rotate3d(1,1,0,26deg)]",
                  )}
                />
              </div>
              <h3 className="font-titulo mt-5 text-lg leading-snug">{p.nombre}</h3>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed",
                  en ? "text-brand-violet" : "text-brand-paper/75",
                )}
              >
                {p.lede}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
