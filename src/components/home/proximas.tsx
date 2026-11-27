import { Link } from "@tanstack/react-router";
import { ONDA_PALETTE, OndaCardTile } from "@/components/home/brand/ondas";
import {
  ModularCardTile,
  modularCardCrest,
  modularCardFamily,
} from "@/components/home/brand/modular";
import { CardArt } from "@/components/site/card-art";
import type { OutlineIconName } from "@/components/site/outline-icon";
import { cn } from "@/lib/utils";

/**
 * Segunda sección de la home, justo después del Hero: próximos programas y
 * tests. Usa exactamente la misma tarjeta que los productos de las líneas
 * (tesela modular para Interacciones, onda para Inglés, ícono de línea).
 * Los tests aún sin fecha no muestran línea de fecha. Las tarjetas sin
 * `to` aún no están abiertas: se ven igual pero no enlazan y dicen
 * «Próximamente».
 */
type Proxima = {
  tipo: string;
  titulo: string;
  fecha?: string;
  /** Sin destino: la tarjeta se muestra como «Próximamente», sin enlace. */
  to?: "/interacciones/programa";
  wide?: boolean;
  cta?: string;
  icon: OutlineIconName;
  line: "ix" | "en";
};

const PROXIMAS: Proxima[] = [
  {
    tipo: "Programa",
    titulo: "Interacciones de Máximo Valor",
    fecha: "Desde el 1 de diciembre",
    to: "/interacciones/programa",
    cta: "Ver el programa",
    icon: "cubo",
    line: "ix",
    wide: true,
  },
  // Dani: el test de deformación y el de inglés todavía no están abiertos.
  {
    tipo: "Test",
    titulo: "Test de deformación",
    icon: "tetraedro",
    line: "ix",
  },
  {
    tipo: "Test",
    titulo: "Test de inglés",
    icon: "dodecaedro",
    line: "en",
  },
];

// Mismo contraste AA por tesela que en camino.tsx.
const TEXT_EN = ["text-brand-ink", "text-brand-paper", "text-brand-paper", "text-brand-paper"];
const TEXT_IX = ["text-brand-paper", "text-brand-ink", "text-brand-paper", "text-brand-paper"];

export function Proximas() {
  return (
    <section
      id="proximas-interacciones"
      aria-label="Próximas interacciones"
      className="relative z-20 bg-brand-paper text-brand-ink"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <p className="text-[13px] font-bold tracking-[0.28em] text-brand-green uppercase">Agenda</p>
        <h2 className="font-titulo mt-4 text-[clamp(2rem,8vw,3.25rem)] leading-[1.05]">
          Próximas interacciones
        </h2>
        <ul className="relative mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PROXIMAS.map((p, i) => {
            const en = p.line === "en";
            const tone = en ? 0 : i;
            return (
              <li key={p.titulo} className={p.wide ? "sm:col-span-2" : undefined}>
                <div
                  className={cn(
                    "grain group relative z-20 flex h-[22rem] flex-col rounded-2xl p-6 sm:h-[24rem] md:p-7 xl:h-[26rem]",
                    (en ? TEXT_EN : TEXT_IX)[tone % 4],
                  )}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    {en ? (
                      <OndaCardTile
                        family={ONDA_PALETTE[tone % 4] ?? "mint"}
                        className="absolute inset-0 h-full w-full"
                      />
                    ) : (
                      <ModularCardTile
                        family={modularCardFamily(tone)}
                        crest={modularCardCrest(tone)}
                        className="absolute inset-0 h-full w-full"
                      />
                    )}
                  </div>
                  {p.to ? (
                    <>
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15 group-has-[:focus-visible]:bg-brand-ink/15"
                      />
                      <Link
                        to={p.to}
                        aria-label={`${p.cta ?? "Ver más"}: ${p.titulo}`}
                        className="absolute inset-0 z-[31] rounded-2xl outline-none"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute top-5 right-5 z-[2] translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
                      >
                        {p.cta} →
                      </span>
                    </>
                  ) : (
                    <span className="pointer-events-none absolute top-5 right-5 z-[2] bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink">
                      Próximamente
                    </span>
                  )}
                  <div className="pointer-events-none relative z-[2] mx-auto mt-8 flex aspect-square w-[48%] max-w-[8.25rem] items-center justify-center">
                    <CardArt src={p.icon} />
                  </div>
                  <div className="pointer-events-none relative z-[3] mt-auto min-h-[6.25rem] w-full">
                    <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-80">
                      {p.tipo}
                    </p>
                    <h3 className="font-titulo flex min-h-[3.25rem] items-center text-xl leading-snug">
                      {p.titulo}
                    </h3>
                    {p.fecha ? (
                      <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed opacity-90">
                        {p.fecha}
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
