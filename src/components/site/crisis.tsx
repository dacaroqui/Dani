import { useMemo, useRef, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { useKeepInView } from "@/hooks/use-keep-in-view";
import { scenarios } from "@/content";

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [active, setActive] = useState<string | null>(scenarios[0]?.id ?? null);
  const [hover, setHover] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const current = scenarios.find((n) => n.id === (hover ?? active)) ?? scenarios[0];
  useKeepInView(panelRef, active);

  const nodes = useMemo(
    () =>
      scenarios.map((s, i) => ({
        ...s,
        yaw: (i / scenarios.length) * 360,
      })),
    [],
  );

  return (
    <section id="crisis" ref={ref} className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="reveal" data-visible={visible}>
          <p className="eyebrow">06 — Crisis</p>
          <h2 className="font-display mt-6 max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
            La sala se sale del plan.
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            En el centro, la interacción. Toca un nodo: cada escenario pide una decisión, no otra
            dinámica.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div
            className="relative mx-auto h-[min(68vw,520px)] w-full max-w-[560px]"
            style={{ perspective: "920px" }}
          >
            <div
              className="crisis-stage absolute inset-0"
              style={{ transformStyle: "preserve-3d", transform: "rotateX(62deg)" }}
            >
              <div
                className="absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
                style={{ transform: "rotateX(90deg) translateZ(-8px)" }}
              />
              <div
                className="absolute top-1/2 left-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.84_0.21_142/0.12),transparent_68%)]"
                style={{ transform: "rotateX(90deg) translateZ(-18px)" }}
              />

              {nodes.map((n) => {
                const lit = n.id === (hover ?? active);
                return (
                  <button
                    key={n.id}
                    type="button"
                    aria-pressed={active === n.id}
                    aria-label={n.label}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setActive(n.id)}
                    onMouseEnter={() => setHover(n.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(n.id)}
                    onBlur={() => setHover(null)}
                    className="absolute top-1/2 left-1/2 outline-none"
                    style={{
                      transform: `rotateY(${n.yaw}deg) translateZ(160px)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <span
                      className={`block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full md:h-5 md:w-5 ${
                        lit ? "bg-primary" : "border border-primary bg-background"
                      }`}
                      style={{
                        boxShadow: lit ? "0 10px 24px oklch(0.84 0.21 142 / 0.45)" : "0 8px 16px oklch(0 0 0 / 0.45)",
                        transform: "rotateX(-62deg)",
                      }}
                    />
                    <span
                      className={`absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.14em] uppercase md:text-xs ${
                        lit ? "text-foreground" : "text-muted-foreground"
                      }`}
                      style={{ transform: "rotateX(-62deg)" }}
                    >
                      {n.short}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary bg-background md:h-24 md:w-24">
                <p className="text-[9px] tracking-[0.16em] text-primary uppercase">Interacción</p>
              </div>
            </div>
          </div>

          <article
            ref={panelRef}
            className="rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] lg:sticky lg:top-28 md:p-10"
          >
            <p className="eyebrow">Escenario</p>
            <h3 className="font-display mt-4 text-3xl md:text-4xl">{current?.label}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{current?.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
