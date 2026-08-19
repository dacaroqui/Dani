import { useMemo } from "react";
import { useScrollProgress } from "@/hooks/use-reveal";

export function Intervencion() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  const nodes = useMemo(() => {
    const list: { x: number; y: number; i: number }[] = [];
    const cols = 7;
    const rows = 5;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        list.push({ x: 120 + c * 110, y: 90 + r * 100, i: r * cols + c });
    return list;
  }, []);

  const anomaly = 17;
  const build = Math.min(1, progress / 0.22);
  const drift = Math.max(0, Math.min(1, (progress - 0.28) / 0.22));
  const beat = (from: number, to: number) => Math.max(0, Math.min(1, (progress - from) / (to - from)));

  const q1 = beat(0.52, 0.62);
  const q2 = beat(0.64, 0.73);
  const q3 = beat(0.78, 0.86);
  const q4 = beat(0.89, 0.97);

  return (
    <section id="intervencion" ref={ref} className="relative h-[520svh] border-t border-border">
      <div className="sticky top-0 h-svh overflow-hidden">
        <svg
          viewBox="0 0 900 560"
          className="absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g stroke="var(--line)" strokeWidth="1">
            {nodes.map((n) =>
              n.i % 7 !== 6 ? (
                <line
                  key={`l${n.i}`}
                  x1={n.x}
                  y1={n.y}
                  x2={n.x + 110}
                  y2={n.y}
                  style={{ opacity: build }}
                />
              ) : null,
            )}
            {nodes.map((n) =>
              n.i < 28 ? (
                <line
                  key={`c${n.i}`}
                  x1={n.x}
                  y1={n.y}
                  x2={n.x}
                  y2={n.y + 100}
                  style={{ opacity: build }}
                />
              ) : null,
            )}
          </g>
          {nodes.map((n) => {
            const isA = n.i === anomaly;
            const dx = isA ? drift * 74 : 0;
            const dy = isA ? -drift * 52 : 0;
            return (
              <g key={n.i}>
                {isA && drift > 0.05 && (
                  <line
                    x1={n.x}
                    y1={n.y}
                    x2={n.x + dx}
                    y2={n.y + dy}
                    stroke="var(--primary)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity={drift}
                  />
                )}
                <circle
                  cx={n.x + dx}
                  cy={n.y + dy}
                  r={isA ? 3 + drift * 4 : 2}
                  fill={isA && drift > 0.1 ? "var(--primary)" : "var(--muted-foreground)"}
                  opacity={isA ? 1 : 0.4 * build}
                />
                {isA && drift > 0.4 && (
                  <circle
                    cx={n.x + dx}
                    cy={n.y + dy}
                    r={14 + drift * 26}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="1"
                    opacity={0.5 * drift}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-5 md:px-10">
          <p className="eyebrow mb-10">03 — Intervención</p>

          <p
            className="font-display max-w-3xl text-4xl leading-tight md:text-7xl"
            style={{ opacity: q1, transform: `translateY(${(1 - q1) * 20}px)` }}
          >
            Aquí es donde ocurre la facilitación.
          </p>

          <p
            className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-2xl"
            style={{ opacity: q2, transform: `translateY(${(1 - q2) * 20}px)` }}
          >
            Cuando algo que no estaba previsto aparece en la sala.
          </p>

          <div className="mt-16 space-y-6">
            <p
              className="font-display text-3xl md:text-5xl"
              style={{ opacity: q3, transform: `translateX(${(1 - q3) * -20}px)` }}
            >
              ¿Sigues el guion?
            </p>
            <p
              className="font-display text-3xl text-primary md:text-5xl"
              style={{ opacity: q4, transform: `translateX(${(1 - q4) * 20}px)` }}
            >
              ¿O sabes intervenir?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
