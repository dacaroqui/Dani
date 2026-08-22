import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo-wide.png.asset.json";

/**
 * Fricción consciente:
 * estructura → anomalía → observación → intervención → criterio.
 * La retícula es el método; el punto naranja es la intervención.
 * La narrativa avanza con el scroll: el lector provoca la fricción.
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

/** Scroll progress (0→1 across the tall hero track) at which each stage begins. */
const THRESHOLDS = [0, 0.06, 0.16, 0.28, 0.4, 0.5, 0.58, 0.72, 0.84];

function stageFor(p: number) {
  let s = 0;
  for (let i = 0; i < THRESHOLDS.length; i++) if (p >= THRESHOLDS[i]) s = i;
  return s;
}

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
  const trackRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? -rect.top / total : 1;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const stage = stageFor(progress);
  const moved = stage >= 4; // travelled along the grid line
  const anomaly = stage >= 6; // left the expected trajectory
  const pos = anomaly ? OFF : moved ? JUNCTION : START;

  // near the end of the track the dot keeps going down and hands over to 01
  const handoff = progress > 0.9;
  const handoffT = handoff ? Math.min(1, (progress - 0.9) / 0.1) : 0;

  return (
    <section id="top" ref={trackRef} className="relative h-[320svh]">
      <div className="sticky top-0 h-svh overflow-hidden pt-16">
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
              opacity: stage >= 3 ? Math.max(0, 1 - handoffT * 1.6) : 0,
              transform: `translateY(${handoffT * 520}px)`,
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
              transform: `translateY(${handoffT * 520}px)`,
              transition:
                "cx 2600ms cubic-bezier(0.22,1,0.36,1), cy 2200ms ease, opacity 900ms ease",
            }}
          />
        </svg>

        <div className="relative mx-auto flex h-[calc(100svh-4rem)] max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
          <img
            src={logo.url}
            alt="Dani Jiménez"
            className="h-8 w-auto object-contain md:h-10"
            style={{ opacity: stage >= 1 ? 1 : 0, transition: "opacity 1400ms ease" }}
          />

          <p
            className="eyebrow mt-10"
            style={{ opacity: stage >= 1 ? 1 : 0, transition: "opacity 1400ms ease 200ms" }}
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
            Quizás necesitas entender <span className="text-primary">por qué</span> sigues usando
            las mismas.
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

        {/* scroll hint: the reader drives the story */}
        <p
          className="eyebrow absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{
            opacity: stage < 4 ? 0.7 : 0,
            transition: "opacity 900ms ease",
          }}
        >
          Desliza para observar
        </p>
      </div>
    </section>
  );
}
