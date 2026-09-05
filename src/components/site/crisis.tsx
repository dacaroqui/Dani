import { useMemo, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { scenarios } from "@/content";

const CX = 200;
const CY = 200;
const R = 148;

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [active, setActive] = useState<string | null>(scenarios[0]?.id ?? null);
  const [hover, setHover] = useState<string | null>(null);

  const nodes = useMemo(
    () =>
      scenarios.map((s, i) => {
        const a = (i / scenarios.length) * Math.PI * 2 - Math.PI / 2;
        return { ...s, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
      }),
    [],
  );

  const current = nodes.find((n) => n.id === (hover ?? active)) ?? nodes[0];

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

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <svg
            viewBox="0 0 400 400"
            className="mx-auto w-full max-w-[520px]"
            role="group"
            aria-label="Red de escenarios alrededor de la interacción"
          >
            {nodes.map((n) => {
              const lit = n.id === (hover ?? active);
              return (
                <line
                  key={`l-${n.id}`}
                  x1={CX}
                  y1={CY}
                  x2={n.x}
                  y2={n.y}
                  stroke={lit ? "var(--primary)" : "var(--color-border)"}
                  strokeWidth={lit ? 1.4 : 1}
                  className="transition-[stroke] duration-300"
                />
              );
            })}
            <circle cx={CX} cy={CY} r={36} fill="var(--color-background)" stroke="var(--primary)" />
            <text
              x={CX}
              y={CY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--primary)"
              fontSize="9"
              letterSpacing="0.12em"
            >
              INTERACCIÓN
            </text>
            {nodes.map((n) => {
              const lit = n.id === (hover ?? active);
              return (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={lit ? 11 : 7}
                    fill={lit ? "var(--primary)" : "var(--color-graphite-soft)"}
                    stroke="var(--primary)"
                    strokeWidth={lit ? 0 : 1}
                    className="cursor-pointer outline-none transition-all duration-300"
                    role="button"
                    tabIndex={0}
                    aria-pressed={active === n.id}
                    aria-label={n.label}
                    onClick={() => setActive(n.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(n.id);
                      }
                    }}
                    onMouseEnter={() => setHover(n.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(n.id)}
                    onBlur={() => setHover(null)}
                  />
                  <text
                    x={n.x}
                    y={n.y + (n.y >= CY ? 24 : -18)}
                    textAnchor="middle"
                    fill={lit ? "var(--foreground)" : "var(--muted-foreground)"}
                    fontSize="8"
                    className="pointer-events-none"
                  >
                    {n.short}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="border border-border p-8 md:p-10">
            <p className="eyebrow">Escenario</p>
            <h3 className="font-display mt-4 text-3xl md:text-4xl">{current?.label}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{current?.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
