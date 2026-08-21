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
        // ordered fade-out: column by column, top to bottom
        vanish: 0.18 + (i / tools.length) * 0.4,
      })),
    [],
  );

  const clarity = Math.max(0, Math.min(1, (progress - 0.55) / 0.35));

  return (
    <section id="criterio" ref={ref} className="relative h-[400svh] border-t border-border">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="relative mx-auto h-full w-full max-w-[1400px] px-5 md:px-10">
          {/* ordered index of techniques, quietly dissolving */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ opacity: 1 - clarity, transition: "opacity 400ms linear" }}
          >
            <div className="grid w-full max-w-5xl grid-cols-2 gap-x-10 gap-y-2 border-y border-border py-10 md:grid-cols-4">
              {items.map((it, i) => {
                const gone = progress > it.vanish;
                return (
                  <span
                    key={i}
                    className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground"
                    style={{
                      opacity: gone ? 0.08 : 0.7,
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


          <div className="relative flex h-full flex-col items-center justify-center text-center">
            <p className="eyebrow mb-8">02 — Técnica vs criterio</p>

            <div className="relative">
              <h2
                className="font-display text-6xl tracking-[0.04em] md:text-9xl"
                style={{
                  opacity: 1 - clarity,
                  filter: `blur(${clarity * 8}px)`,
                  position: clarity > 0.5 ? "absolute" : "relative",
                  inset: clarity > 0.5 ? 0 : undefined,
                }}
              >
                DINÁMICAS
              </h2>
              <h2
                className="font-display text-6xl tracking-[0.04em] text-primary md:text-9xl"
                style={{
                  opacity: clarity,
                  transform: `translateY(${(1 - clarity) * 24}px)`,
                  position: clarity > 0.5 ? "relative" : "absolute",
                  inset: clarity > 0.5 ? undefined : 0,
                }}
              >
                CRITERIO
              </h2>
            </div>

            <div
              className="mt-10 grid max-w-3xl gap-2 text-base md:grid-cols-2 md:text-xl"
              style={{
                opacity: clarity,
                transform: `translateY(${(1 - clarity) * 30}px)`,
                transition: "opacity 400ms ease",
              }}
            >
              {["Saber qué hacer.", "Cuándo hacerlo.", "Por qué hacerlo.", "Y cuándo no intervenir."].map(
                (l, i) => (
                  <p key={l} className={i === 3 ? "text-foreground" : "text-muted-foreground"}>
                    {l}
                  </p>
                ),
              )}
            </div>

            <p
              className="mt-14 text-xs tracking-[0.24em] text-muted-foreground uppercase"
              style={{ opacity: 1 - clarity }}
            >
              Sigue bajando
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
