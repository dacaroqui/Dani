import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { useScrollProgress } from "@/hooks/use-reveal";
import { ToolsList } from "@/components/site/tools-list";

const catalog = [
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

export function Revelacion() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  const items = useMemo(
    () =>
      catalog.map((t, i) => {
        const tNorm = catalog.length <= 1 ? 0 : i / (catalog.length - 1);
        return { t, leave: 0.26 + tNorm * 0.36 };
      }),
    [],
  );
  const clarity = Math.max(0, Math.min(1, (progress - 0.62) / 0.3));

  return (
    <>
      <section id="revelacion" ref={ref} className="relative h-[400svh] border-t border-border">
        <div className="sticky top-0 flex h-svh items-center overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
            <p className="eyebrow text-center">07 — Revelación</p>

            <div className="relative mt-5 flex h-[5rem] items-center justify-center md:mt-8 md:h-[8rem]">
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

            <div className="relative mt-6 min-h-[18rem] md:mt-8 md:min-h-[20rem]">
              <div
                className="absolute inset-x-0 top-0"
                style={{ opacity: 1 - clarity, transition: "opacity 400ms linear" }}
              >
                <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-10 gap-y-2 border-y border-border py-8 md:grid-cols-4">
                  {items.map((it, i) => {
                    const lit = progress < it.leave;
                    return (
                      <span
                        key={i}
                        className="text-[11px] tracking-[0.16em] uppercase"
                        style={{
                          color: lit ? "oklch(0.99 0 0)" : "oklch(0.62 0 0 / 0.28)",
                          transform: lit ? "none" : "translateY(-4px)",
                          transition:
                            "color 700ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)",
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
                <p className="font-display text-center text-xl leading-tight md:text-4xl">
                  En un escenario se necesita…
                </p>
                <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground md:text-base">
                  Cómo usamos el criterio en las dinámicas que siguen, para tu equipo.
                </p>
                <div className="mx-auto mt-6 grid max-w-3xl gap-2 border-y border-border py-6 text-center text-base md:mt-8 md:py-8 md:grid-cols-2 md:text-xl">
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

      <section id="herramientas-escenario" className="border-t border-border py-28 md:py-40">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <ToolsList />
          <Link
            to="/herramientas"
            className="hover-shift mt-10 inline-flex text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-primary"
          >
            Ver herramientas →
          </Link>
        </div>
      </section>
    </>
  );
}
