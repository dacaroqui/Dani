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
        left: 4 + ((i * 37) % 86),
        top: 6 + ((i * 53) % 78),
        rot: ((i * 47) % 17) - 8,
        appear: 0.06 + (i / tools.length) * 0.34,
        vanish: 0.5 + ((i * 7) % tools.length) / tools.length * 0.3,
      })),
    [],
  );

  const clarity = Math.max(0, Math.min(1, (progress - 0.55) / 0.35));

  return (
    <section id="criterio" ref={ref} className="relative h-[400svh] border-t border-border">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="relative mx-auto h-full w-full max-w-[1400px] px-5 md:px-10">
          {/* noise field */}
          <div
            className="absolute inset-0"
            style={{ opacity: 1 - clarity, transition: "opacity 300ms linear" }}
          >
            {items.map((it, i) => {
              const shown = progress > it.appear && progress < it.vanish;
              return (
                <span
                  key={i}
                  className="absolute border border-border bg-graphite px-3 py-2 text-[11px] tracking-[0.08em] text-muted-foreground"
                  style={{
                    left: `${it.left}%`,
                    top: `${it.top}%`,
                    transform: `rotate(${it.rot}deg) scale(${shown ? 1 : 0.85})`,
                    opacity: shown ? 1 : 0,
                    transition: "opacity 450ms ease, transform 550ms cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  {it.t}
                </span>
              );
            })}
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
