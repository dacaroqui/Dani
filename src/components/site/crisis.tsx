import { useMemo, useRef, useState, type MouseEvent } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { useKeepInView } from "@/hooks/use-keep-in-view";
import { scenarios } from "@/content";

const CX = 200;
const CY = 200;
const R = 148;

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [active, setActive] = useState(scenarios[0]?.id ?? "");
  const [hover, setHover] = useState<string | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const panelRef = useRef<HTMLElement>(null);
  useKeepInView(panelRef, active);

  const nodes = useMemo(
    () =>
      scenarios.map((s, i) => {
        const a = (i / scenarios.length) * Math.PI * 2 - Math.PI / 2;
        return { ...s, i, a, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
      }),
    [],
  );

  const focus = hover ?? active;
  const current = nodes.find((n) => n.id === focus) ?? nodes[0];
  const nCount = nodes.length;
  const focusI = current?.i ?? 0;
  const prev = nodes[(focusI - 1 + nCount) % nCount];
  const next = nodes[(focusI + 1) % nCount];
  const formation = current && prev && next;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - box.left) / box.width - 0.5) * 10,
      y: ((e.clientY - box.top) / box.height - 0.5) * 8,
    });
  };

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
          <div
            className="mx-auto w-full max-w-[520px]"
            onMouseMove={onMove}
            onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          >
            <svg
              viewBox="0 0 400 400"
              className="w-full"
              role="group"
              aria-label="Red de escenarios alrededor de la interacción"
              style={{
                transform: `translate(${parallax.x}px, ${parallax.y}px)`,
                transition: "transform 400ms ease",
              }}
            >
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke="var(--color-border)"
                strokeDasharray="3 5"
              />

              {formation ? (
                <polygon
                  points={`${CX},${CY} ${prev.x},${prev.y} ${current.x},${current.y} ${next.x},${next.y}`}
                  fill="oklch(0.84 0.21 142 / 0.08)"
                  stroke="var(--primary)"
                  strokeWidth="0.8"
                  className="transition-opacity duration-500"
                />
              ) : null}

              {nodes.map((n) => {
                const lit = n.id === focus;
                const near = n.id === prev?.id || n.id === next?.id;
                return (
                  <line
                    key={`l-${n.id}`}
                    x1={CX}
                    y1={CY}
                    x2={n.x}
                    y2={n.y}
                    stroke={lit || near ? "var(--primary)" : "var(--color-border)"}
                    strokeWidth={lit ? 1.6 : near ? 1.15 : 1}
                    opacity={lit ? 1 : near ? 0.55 : 0.7}
                    className="transition-[stroke,opacity] duration-300"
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
                const lit = n.id === focus;
                const near = n.id === prev?.id || n.id === next?.id;
                return (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={lit ? 11 : near ? 8 : 7}
                      fill={lit ? "var(--primary)" : "var(--color-background)"}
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
