import { useMemo, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { scenarios } from "@/content";

const CX = 210;
const CY = 200;
const R = 150;
const TILT = 0.72;

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [active, setActive] = useState<string | null>(scenarios[0]?.id ?? null);
  const [hover, setHover] = useState<string | null>(null);

  const nodes = useMemo(
    () =>
      scenarios.map((s, i) => {
        const a = (i / scenarios.length) * Math.PI * 2 - Math.PI / 2;
        const x3 = Math.cos(a) * R;
        const z3 = Math.sin(a) * R;
        const y3 = z3 * Math.sin(TILT);
        const z = z3 * Math.cos(TILT);
        const persp = 280 / (280 + z);
        return {
          ...s,
          x: CX + x3 * persp,
          y: CY + y3 * persp,
          z,
          persp,
        };
      }),
    [],
  );

  const ordered = useMemo(() => [...nodes].sort((a, b) => a.z - b.z), [nodes]);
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
            viewBox="0 0 420 400"
            className="mx-auto w-full max-w-[520px]"
            role="group"
            aria-label="Red de escenarios alrededor de la interacción"
          >
            <ellipse
              cx={CX}
              cy={CY}
              rx={R}
              ry={R * Math.sin(TILT)}
              fill="none"
              stroke="var(--color-border)"
              strokeDasharray="3 5"
            />
            {ordered.map((n) => {
              const lit = n.id === (hover ?? active);
              return (
                <line
                  key={`l-${n.id}`}
                  x1={CX}
                  y1={CY}
                  x2={n.x}
                  y2={n.y}
                  stroke={lit ? "var(--primary)" : "var(--color-border)"}
                  strokeWidth={(lit ? 1.6 : 1) * n.persp}
                  opacity={0.45 + n.persp * 0.45}
                />
              );
            })}
            <circle
              cx={CX}
              cy={CY}
              r={34}
              fill="var(--color-background)"
              stroke="var(--primary)"
              strokeWidth="1.4"
            />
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
            {ordered.map((n) => {
              const lit = n.id === (hover ?? active);
              const r = (lit ? 10 : 6.5) * n.persp;
              return (
                <g key={n.id}>
                  <ellipse
                    cx={n.x + 1}
                    cy={n.y + 7 * n.persp}
                    rx={r * 1.4}
                    ry={r * 0.35}
                    fill="oklch(0 0 0 / 0.35)"
                  />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill={lit ? "var(--primary)" : "var(--color-background)"}
                    stroke="var(--primary)"
                    strokeWidth={lit ? 0 : 1.2}
                    className="cursor-pointer outline-none"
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
                    y={n.y + (n.y >= CY ? 18 : -14) * n.persp}
                    textAnchor="middle"
                    fill={lit ? "var(--foreground)" : "var(--muted-foreground)"}
                    fontSize={7.5 * n.persp}
                    className="pointer-events-none"
                    opacity={0.55 + n.persp * 0.45}
                  >
                    {n.short}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="border border-border bg-background p-8 transition-colors hover:bg-graphite md:p-10">
            <p className="eyebrow">Escenario</p>
            <h3 className="font-display mt-4 text-3xl md:text-4xl">{current?.label}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{current?.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
