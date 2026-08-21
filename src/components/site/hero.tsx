import { useEffect, useState } from "react";
import logo from "@/assets/logo-wide.png.asset.json";


/** Subtle geometric lattice that builds itself, then breaks one piece out of the system. */
function Lattice({ stage }: { stage: number }) {
  const nodes: { x: number; y: number }[] = [];
  const cols = 9;
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({ x: 60 + c * 110, y: 90 + r * 110 });
    }
  }
  const broken = 4 * cols + 5; // the piece that leaves the grid

  return (
    <svg
      viewBox="0 0 1000 620"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <g stroke="var(--line)" strokeWidth="1">
        {Array.from({ length: rows }).map((_, r) => (
          <line
            key={`h${r}`}
            x1="60"
            x2="940"
            y1={90 + r * 110}
            y2={90 + r * 110}
            style={{
              opacity: stage >= 1 ? 1 : 0,
              transition: `opacity 1200ms ease ${r * 120}ms`,
            }}
          />
        ))}
        {Array.from({ length: cols }).map((_, c) => (
          <line
            key={`v${c}`}
            y1="90"
            y2="530"
            x1={60 + c * 110}
            x2={60 + c * 110}
            style={{
              opacity: stage >= 1 ? 1 : 0,
              transition: `opacity 1200ms ease ${c * 90}ms`,
            }}
          />
        ))}
      </g>

      {/* golden-ratio arc, drawn once the structure exists */}
      <path
        d="M60 530 A470 470 0 0 1 530 60"
        fill="none"
        stroke="var(--line)"
        strokeWidth="1"
        strokeDasharray="1200"
        strokeDashoffset={stage >= 2 ? 0 : 1200}
        style={{ transition: "stroke-dashoffset 2600ms cubic-bezier(0.16,1,0.3,1)" }}
      />

      {nodes.map((n, i) => {
        const isBroken = i === broken && stage >= 3;
        return (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={isBroken ? 4 : 1.6}
            fill={isBroken ? "var(--primary)" : "var(--muted-foreground)"}
            style={{
              opacity: stage >= 1 ? (isBroken ? 1 : 0.45) : 0,
              transform: isBroken ? "translate(46px, -58px)" : "none",
              transition:
                "transform 1400ms cubic-bezier(0.16,1,0.3,1), opacity 900ms ease, r 600ms ease, fill 600ms ease",
            }}
          />
        );
      })}
    </svg>
  );
}

const lines = [
  "Quizás no necesitas aprender otra dinámica.",
  "Quizás necesitas entender por qué sigues usando las mismas.",
];

export function Hero() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const times = [300, 1500, 3200, 4600, 5600, 6600];
    const timers = times.map((t, i) => window.setTimeout(() => setStage(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section id="top" className="relative min-h-svh overflow-hidden pt-16">
      <Lattice stage={stage} />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
        <img
          src={logo.url}
          alt="Dani Jiménez"
          className="mb-10 h-10 w-auto object-contain opacity-90 md:h-12"
          style={{
            opacity: stage >= 1 ? 0.9 : 0,
            transition: "opacity 1400ms ease",
          }}
        />

        <p
          className="eyebrow"
          style={{
            opacity: stage >= 1 ? 1 : 0,
            transition: "opacity 1200ms ease",
          }}
        >
          Facilitación · Formación de facilitadores
        </p>


        <h1
          className="font-display mt-6 text-[13vw] leading-[0.9] tracking-[0.02em] md:text-[7.5vw]"
          style={{
            opacity: stage >= 1 ? 1 : 0,
            transform: stage >= 1 ? "none" : "translateY(28px)",
            transition: "opacity 1400ms ease, transform 1400ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          DANI JIMÉNEZ
        </h1>

        <div className="mt-12 max-w-3xl space-y-5">
          {lines.map((l, i) => (
            <p
              key={l}
              className={`text-lg leading-snug md:text-2xl ${
                i === 1 ? "text-foreground" : "text-muted-foreground"
              }`}
              style={{
                opacity: stage >= (i === 0 ? 2 : 4) ? 1 : 0,
                transform: stage >= (i === 0 ? 2 : 4) ? "none" : "translateY(18px)",
                transition: "opacity 1100ms ease, transform 1100ms cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              {i === 1 ? (
                <>
                  Quizás necesitas entender <span className="text-primary">por qué</span> sigues
                  usando las mismas.
                </>
              ) : (
                l
              )}
            </p>
          ))}
        </div>

        <p
          className="font-display mt-14 text-4xl md:text-6xl"
          style={{
            opacity: stage >= 5 ? 1 : 0,
            transform: stage >= 5 ? "none" : "translateY(16px)",
            transition: "opacity 1200ms ease, transform 1200ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          Facilitación con criterio.
        </p>

        <div
          className="mt-12"
          style={{
            opacity: stage >= 6 ? 1 : 0,
            transition: "opacity 1200ms ease",
          }}
        >
          <a
            href="#friccion"
            className="group inline-flex items-center gap-4 border border-border px-6 py-4 text-xs tracking-[0.22em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Cuestiona cómo estás facilitando
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
