import { useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { useKeepInView } from "@/hooks/use-keep-in-view";
import { scenarios, scenarioServices } from "@/content";
import { groupRecommendations } from "@/lib/scenario-reco";

const CX = 200;
const CY = 200;
const R = 148;

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [selected, setSelected] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  useKeepInView(panelRef, selected.length > 0 ? "on" : null);

  const nodes = useMemo(
    () =>
      scenarios.map((s, i) => {
        const a = (i / scenarios.length) * Math.PI * 2 - Math.PI / 2;
        return { ...s, i, a, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
      }),
    [],
  );

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const chosen = nodes.filter((n) => selected.includes(n.id));
  const recos = groupRecommendations(selected, scenarios, scenarioServices);
  const selectionPoints = chosen.map((n) => `${n.x},${n.y}`).join(" ");
  const [pairA, pairB] = chosen;

  return (
    <section id="crisis" ref={ref} className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="reveal" data-visible={visible}>
          <h2 className="font-display max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
            La sala se sale del plan.
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            En el centro, la interacción. Toca los nodos que reconozcas —puedes combinar varios— y a
            la derecha verás qué de lo que hace Dani te sirve.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="mx-auto w-full max-w-[520px]">
            <svg
              viewBox="0 0 400 400"
              className="w-full"
              role="group"
              aria-label="Red de escenarios alrededor de la interacción"
            >
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke="var(--color-border)"
                strokeDasharray="3 5"
              />

              {chosen.length >= 3 ? (
                <polygon
                  points={selectionPoints}
                  fill="oklch(0.84 0.21 142 / 0.1)"
                  stroke="var(--primary)"
                  strokeWidth="0.8"
                  className="transition-opacity duration-500"
                />
              ) : pairA && pairB ? (
                <line
                  x1={pairA.x}
                  y1={pairA.y}
                  x2={pairB.x}
                  y2={pairB.y}
                  stroke="var(--primary)"
                  strokeWidth="0.8"
                />
              ) : null}

              {nodes.map((n) => {
                const on = selected.includes(n.id);
                return (
                  <line
                    key={`l-${n.id}`}
                    x1={CX}
                    y1={CY}
                    x2={n.x}
                    y2={n.y}
                    stroke={on ? "var(--primary)" : "var(--color-border)"}
                    strokeWidth={on ? 1.6 : 1}
                    opacity={on ? 1 : 0.6}
                    className="transition-[stroke,opacity] duration-300"
                  />
                );
              })}

              <circle
                cx={CX}
                cy={CY}
                r={36}
                fill="var(--color-background)"
                stroke="var(--primary)"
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

              {nodes.map((n) => {
                const on = selected.includes(n.id);
                const lit = on || hover === n.id;
                return (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={on ? 11 : lit ? 9 : 7}
                      fill={on ? "var(--primary)" : "var(--color-background)"}
                      stroke="var(--primary)"
                      strokeWidth={on ? 0 : 1}
                      className="cursor-pointer outline-none transition-all duration-300"
                      role="button"
                      tabIndex={0}
                      aria-pressed={on}
                      aria-label={n.label}
                      onClick={() => toggle(n.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle(n.id);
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
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                Tu sala
              </p>
              {selected.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-primary"
                >
                  Limpiar
                </button>
              ) : null}
            </div>

            {selected.length === 0 ? (
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Toca uno o varios nodos para armar el escenario que reconoces. Según lo que elijas,
                aquí aparece lo que Dani ha desarrollado para sostener ese momento —criterio, no
                otra dinámica.
              </p>
            ) : (
              <>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {chosen.map((n) => (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => toggle(n.id)}
                        aria-label={`Quitar ${n.short}`}
                        className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-xs tracking-[0.08em] text-foreground transition-colors hover:border-primary"
                      >
                        {n.short}
                        <span aria-hidden className="text-muted-foreground">
                          ×
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 space-y-6">
                  {recos.map((r) => (
                    <div
                      key={r.service}
                      className="border-t border-border pt-5 first:border-t-0 first:pt-0"
                    >
                      <h3 className="font-display text-2xl leading-tight md:text-3xl">
                        {r.service}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {r.reasons.map((reason) => (
                          <li
                            key={reason.short}
                            className="text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="text-foreground">{reason.short}:</span> {reason.fit}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={r.href}
                        className="hover-shift mt-4 inline-flex text-xs tracking-[0.2em] text-primary uppercase"
                      >
                        Ver →
                      </Link>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contacto"
                  className="mt-8 inline-flex text-sm tracking-[0.16em] text-primary uppercase transition-transform hover:translate-x-1"
                >
                  Conversar con Dani →
                </Link>
              </>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
