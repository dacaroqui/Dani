import { useMemo } from "react";
import { useScrollProgress } from "@/hooks/use-reveal";

const tools = [
  "Rompehielos",
  "World Café",
  "Post-its",
  "Design Thinking",
  "Lego Serious Play",
  "Círculo de cierre",
  "Matriz 2x2",
  "Energizer",
  "Speed networking",
  "Mapa de empatía",
  "Fishbowl",
  "Open Space",
  "Timeboxing",
  "Retrospectiva",
  "Storytelling",
  "Dinámica del nudo",
  "Six Hats",
  "Check-in",
  "Cadáver exquisito",
  "Canvas",
  "Dot voting",
  "Role play",
  "Pecha Kucha",
  "Termómetro",
];

export function Criterio() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  const items = useMemo(
    () =>
      tools.map((t, i) => ({
        t,
        vanish: 0.18 + (i / tools.length) * 0.4,
      })),
    [],
  );

  const clarity = Math.max(0, Math.min(1, (progress - 0.62) / 0.3));

  return (
    <section id="criterio" ref={ref} className="relative h-[400svh] border-t border-border">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <p className="eyebrow text-center">02 — Técnica vs criterio</p>

          {/* Titular: DINÁMICAS se retira y CRITERIO ocupa su lugar */}
          <div className="relative mt-8 flex h-[6rem] items-center justify-center md:h-[9rem]">
            <h2
              className="font-display absolute text-6xl tracking-[0.04em] md:text-8xl"
              style={{
                opacity: 1 - clarity,
                filter: `blur(${clarity * 8}px)`,
              }}
            >
              DINÁMICAS
            </h2>
            <h2
              className="font-display absolute text-6xl tracking-[0.04em] text-primary md:text-8xl"
              style={{
                opacity: clarity,
                transform: `translateY(${(1 - clarity) * 24}px)`,
              }}
            >
              CRITERIO
            </h2>
          </div>

          {/* Índice ordenado, debajo del titular: nunca se solapan */}
          <div className="relative mt-10 min-h-[13rem] md:min-h-[11rem]">
            <div
              className="absolute inset-x-0 top-0"
              style={{ opacity: 1 - clarity, transition: "opacity 400ms linear" }}
            >
              <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-10 gap-y-2 border-y border-border py-8 md:grid-cols-4">
                {items.map((it, i) => {
                  const gone = progress > it.vanish;
                  return (
                    <span
                      key={i}
                      className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground"
                      style={{
                        opacity: gone ? 0.08 : 0.75,
                        transform: gone ? "translateY(-4px)" : "none",
                        transition:
                          "opacity 700ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)",
                      }}
                    >
                      {it.t}
                    </span>
                  );
                })}
              </div>
            </div>

            <div
              className="absolute inset-x-0 top-0"
              style={{
                opacity: clarity,
                transform: `translateY(${(1 - clarity) * 30}px)`,
                transition: "opacity 400ms ease",
              }}
            >
              <div className="mx-auto grid max-w-3xl gap-2 border-y border-border py-8 text-center text-base md:grid-cols-2 md:text-xl">
                {["Saber qué hacer.", "Cuándo hacerlo.", "Por qué hacerlo.", "Y cuándo no intervenir."].map(
                  (l, i) => (
                    <p key={l} className={i === 3 ? "text-foreground" : "text-muted-foreground"}>
                      {l}
                    </p>
                  ),
                )}
              </div>
            </div>
          </div>

          <p
            className="mt-10 text-center text-xs tracking-[0.24em] text-muted-foreground uppercase"
            style={{ opacity: 1 - clarity }}
          >
            Sigue bajando
          </p>
        </div>
      </div>
    </section>
  );
}
