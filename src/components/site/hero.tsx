import { useEffect, useState } from "react";

/**
 * Fricción consciente:
 * estructura → anomalía → observación → intervención → criterio.
 * La retícula es el método; el punto naranja es la intervención.
 */

const COLS = 9;
const ROWS = 5;
const X0 = 60;
const Y0 = 90;
const STEP = 110;

/** Waypoints of the orange dot inside the structure. */
const START = { x: X0 + STEP, y: Y0 + STEP * 2 };
const JUNCTION = { x: X0 + STEP * 5, y: Y0 + STEP * 2 };
const OFF = { x: X0 + STEP * 6.6, y: Y0 + STEP * 0.75 };

function Structure({ stage, anomaly }: { stage: number; anomaly: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <g stroke="var(--line)" strokeWidth="1" opacity="0.55">
        {Array.from({ length: ROWS }).map((_, r) => {
          // the row just above the junction is the one that quietly shifts
          const shifted = anomaly && r === 1;
          return (
            <line
              key={`h${r}`}
              x1={X0}
              x2={1000 - X0}
              y1={Y0 + r * STEP}
              y2={Y0 + r * STEP}
              style={{
                opacity: stage >= 1 ? 1 : 0,
                transform: shifted ? "translateY(-9px)" : "none",
                transition: `opacity 1600ms ease ${r * 140}ms, transform 2200ms cubic-bezier(0.16,1,0.3,1)`,
              }}
            />
          );
        })}
        {Array.from({ length: COLS }).map((_, c) => {
          const shifted = anomaly && c === 6;
          return (
            <line
              key={`v${c}`}
              x1={X0 + c * STEP}
              x2={X0 + c * STEP}
              y1={Y0}
              y2={Y0 + (ROWS - 1) * STEP}
              style={{
                opacity: stage >= 1 ? 1 : 0,
                transform: shifted ? "translateX(11px)" : "none",
                transition: `opacity 1600ms ease ${c * 110}ms, transform 2200ms cubic-bezier(0.16,1,0.3,1)`,
              }}
            />
          );
        })}
      </g>

      {/* the trace the dot leaves once it abandons the expected path */}
      <path
        d={`M${JUNCTION.x} ${JUNCTION.y} C ${JUNCTION.x + 90} ${JUNCTION.y}, ${OFF.x - 40} ${
          OFF.y + 90
        }, ${OFF.x} ${OFF.y}`}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1"
        opacity="0.5"
        strokeDasharray="360"
        strokeDashoffset={anomaly ? 0 : 360}
        style={{ transition: "stroke-dashoffset 2200ms cubic-bezier(0.16,1,0.3,1)" }}
      />
    </svg>
  );
}

export function Hero() {
  const [stage, setStage] = useState(0);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStage(9);
      return;
    }
    const times = [200, 1300, 2400, 3000, 5900, 6400, 7600, 9000];
    const timers = times.map((t, i) => window.setTimeout(() => setStage(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScroll(Math.min(1, window.scrollY / Math.max(1, window.innerHeight)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const moved = stage >= 4; // travelled along the grid line
  const anomaly = stage >= 6; // left the expected trajectory
  const pos = anomaly ? OFF : moved ? JUNCTION : START;

  // once the reader scrolls, the dot keeps going down and hands over to 01
  const handoff = scroll > 0.02;

  return (
    <section id="top" className="relative min-h-svh overflow-hidden pt-16">
      <Structure stage={stage} anomaly={anomaly} />

      {/* the orange dot lives in the same coordinate space as the structure */}
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx={pos.x}
          cy={pos.y}
          r={anomaly ? 5 : 3.5}
          fill="var(--primary)"
          style={{
            opacity: stage >= 3 ? (handoff ? Math.max(0, 1 - scroll * 1.6) : 1) : 0,
            transform: `translateY(${handoff ? scroll * 520 : 0}px)`,
            transition:
              "cx 2600ms cubic-bezier(0.22,1,0.36,1), cy 2200ms cubic-bezier(0.16,1,0.3,1), r 900ms ease, opacity 900ms ease",
          }}
        />
        <circle
          cx={pos.x}
          cy={pos.y}
          r="14"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1"
          style={{
            opacity: stage === 5 ? 0.45 : 0,
            transform: `translateY(${handoff ? scroll * 520 : 0}px)`,
            transition: "cx 2600ms cubic-bezier(0.22,1,0.36,1), cy 2200ms ease, opacity 900ms ease",
          }}
        />
      </svg>

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
        <p
          className="eyebrow"
          style={{ opacity: stage >= 1 ? 1 : 0, transition: "opacity 1400ms ease" }}
        >
          Facilitación · Formación de facilitadores
        </p>

        <h1
          className="font-display mt-8 max-w-[16ch] text-[13vw] leading-[0.95] tracking-[0.01em] md:max-w-[13ch] md:text-[6.4vw]"
          style={{
            opacity: stage >= 2 ? 1 : 0,
            transform: stage >= 2 ? "none" : "translateY(24px)",
            transition: "opacity 1600ms ease, transform 1600ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          Quizás no necesitas otra dinámica.
        </h1>

        <p
          className="mt-12 max-w-xl text-lg leading-snug text-muted-foreground md:text-2xl"
          style={{
            opacity: stage >= 7 ? 1 : 0,
            transform: stage >= 7 ? "none" : "translateY(14px)",
            transition: "opacity 1400ms ease, transform 1400ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          Quizás necesitas entender <span className="text-primary">por qué</span> sigues usando las
          mismas.
        </p>

        <div
          className="mt-14 flex flex-col items-start gap-8"
          style={{
            opacity: stage >= 8 ? 1 : 0,
            transform: stage >= 8 ? "none" : "translateY(12px)",
            transition: "opacity 1400ms ease, transform 1400ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="flex items-center gap-5">
            <span className="h-px w-12 bg-primary" />
            <p className="font-display text-2xl md:text-4xl">Facilitación con criterio.</p>
          </div>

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
