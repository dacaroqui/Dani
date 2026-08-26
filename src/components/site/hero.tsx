import { useEffect, useRef, useState } from "react";

/**
 * Fricción consciente.
 * Izquierda: la afirmación. Derecha: la estructura, la desviación
 * y el símbolo oficial (D + J / libro) que emerge de esa intervención.
 * Todo avanza con el scroll; la línea continúa hacia "01".
 */

const VB_W = 400;
const VB_H = 620;

/** Waypoints of the orange dot inside the structure. */
const START = { x: 50, y: 310 };
const JUNCTION = { x: 200, y: 310 };
const OFF = { x: 250, y: 200 };

const DEVIATION = `M${JUNCTION.x} ${JUNCTION.y} C ${JUNCTION.x + 40} ${JUNCTION.y}, ${OFF.x - 10} ${OFF.y + 70}, ${OFF.x} ${OFF.y}`;

/**
 * La identidad se construye en tres actos:
 *   1. una D  →  2. una J  →  3. la unión de ambas: el símbolo-libro.
 */
type Stroke = { d: string; len: number; accent?: boolean };

const LETTER_D: Stroke[] = [
  { d: "M196 186 L196 342", len: 156 },
  { d: "M196 186 C258 190 264 250 250 292 C243 317 223 334 196 342", len: 230 },
];

const LETTER_J: Stroke[] = [
  { d: "M276 186 L326 186", len: 50 },
  { d: "M308 186 L308 300 C308 331 281 345 258 330", len: 180 },
];

const UNION: Stroke[] = [
  { d: "M252 200 L252 346", len: 146, accent: true },
  { d: "M196 186 C216 190 240 194 252 200", len: 60 },
  { d: "M308 186 C292 190 264 194 252 200", len: 60 },
  { d: "M196 342 C214 351 240 352 252 346", len: 60 },
  { d: "M258 330 C252 336 252 341 252 346", len: 20 },
];


function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function ramp(p: number, from: number, to: number) {
  return clamp01((p - from) / (to - from));
}

function RightNarrative({ p }: { p: number }) {
  const gridIn = p > 0.03;
  const moved = p > 0.28;
  const ring = p > 0.36 && p < 0.46;
  const anomaly = p > 0.44;
  const pos = anomaly ? OFF : moved ? JUNCTION : START;

  const descend = ramp(p, 0.92, 1);
  const dotY = pos.y + descend * (VB_H + 40 - pos.y);
  const dotX = pos.x;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none h-full w-full"
      aria-hidden="true"
    >
      {/* retícula: la estructura */}
      <g stroke="var(--line)" strokeWidth="1">
        {Array.from({ length: 11 }).map((_, r) => {
          const y = 60 + r * 50;
          const shifted = anomaly && r === 4;
          return (
            <line
              key={`h${r}`}
              x1={0}
              x2={VB_W}
              y1={y}
              y2={y}
              style={{
                opacity: gridIn ? 1 : 0,
                transform: shifted ? "translateY(-7px)" : "none",
                transition: `opacity 1400ms ease ${r * 90}ms, transform 2000ms cubic-bezier(0.16,1,0.3,1)`,
              }}
            />
          );
        })}
        {Array.from({ length: 9 }).map((_, c) => {
          const x = c * 50;
          const shifted = anomaly && c === 5;
          return (
            <line
              key={`v${c}`}
              x1={x}
              x2={x}
              y1={40}
              y2={VB_H}
              style={{
                opacity: gridIn ? 1 : 0,
                transform: shifted ? "translateX(9px)" : "none",
                transition: `opacity 1400ms ease ${c * 90}ms, transform 2000ms cubic-bezier(0.16,1,0.3,1)`,
              }}
            />
          );
        })}
      </g>

      {/* trayectoria esperada */}
      <line
        x1={START.x}
        y1={START.y}
        x2={JUNCTION.x}
        y2={JUNCTION.y}
        stroke="var(--primary)"
        strokeWidth="1"
        opacity="0.35"
        strokeDasharray="150"
        strokeDashoffset={moved ? 0 : 150}
        style={{ transition: "stroke-dashoffset 1600ms cubic-bezier(0.22,1,0.36,1)" }}
      />

      {/* la desviación */}
      <path
        d={DEVIATION}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1"
        opacity="0.55"
        strokeDasharray="200"
        strokeDashoffset={anomaly ? 0 : 200}
        style={{ transition: "stroke-dashoffset 1800ms cubic-bezier(0.16,1,0.3,1)" }}
      />

      {/* Acto 1 — la D. Acto 2 — la J. Acto 3 — su unión: el símbolo. */}
      {(() => {
        const dT = (i: number) => ramp(p, 0.46 + i * 0.05, 0.58 + i * 0.05);
        const jT = (i: number) => ramp(p, 0.6 + i * 0.04, 0.72 + i * 0.04);
        const uT = (i: number) => ramp(p, 0.76 + i * 0.02, 0.88 + i * 0.02);
        const union = ramp(p, 0.76, 0.94);
        const dLabel = ramp(p, 0.5, 0.56) * (1 - ramp(p, 0.66, 0.74));
        const jLabel = ramp(p, 0.64, 0.7) * (1 - ramp(p, 0.76, 0.82));

        const draw = (s: Stroke, i: number, t: number) => (
          <path
            key={i}
            d={s.d}
            stroke={s.accent ? "var(--primary)" : "var(--foreground)"}
            strokeWidth={s.accent ? 1.4 : 1.1}
            opacity={(s.accent ? 0.8 : 0.42) * t}
            strokeDasharray={s.len}
            strokeDashoffset={s.len * (1 - t)}
          />
        );

        return (
          <g fill="none" strokeLinecap="round">
            <g style={{ transform: `translateX(${union * 5}px)`, transition: "transform 900ms cubic-bezier(0.16,1,0.3,1)" }}>
              {LETTER_D.map((s, i) => draw(s, i, dT(i)))}
            </g>
            <g style={{ transform: `translateX(${union * -5}px)`, transition: "transform 900ms cubic-bezier(0.16,1,0.3,1)" }}>
              {LETTER_J.map((s, i) => draw(s, i, jT(i)))}
            </g>
            {UNION.map((s, i) => draw(s, i, uT(i)))}

            <text
              x="150"
              y="372"
              fill="var(--muted-foreground)"
              fontSize="10"
              letterSpacing="4"
              opacity={dLabel * 0.8}
            >
              D
            </text>
            <text
              x="330"
              y="372"
              fill="var(--muted-foreground)"
              fontSize="10"
              letterSpacing="4"
              opacity={jLabel * 0.8}
            >
              J
            </text>
            <text
              x="252"
              y="392"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize="9"
              letterSpacing="5"
              opacity={ramp(p, 0.86, 0.94) * 0.7}
            >
              D + J
            </text>
          </g>
        );
      })()}


      {/* la línea continúa hacia la siguiente sección */}
      <line
        x1={OFF.x}
        y1={346}
        x2={OFF.x}
        y2={VB_H + 40}
        stroke="var(--primary)"
        strokeWidth="1"
        opacity="0.4"
        strokeDasharray={VB_H}
        strokeDashoffset={VB_H * (1 - descend)}
      />

      {/* el punto: la intervención */}
      <circle
        cx={dotX}
        cy={dotY}
        r={anomaly ? 4.5 : 3.5}
        fill="var(--primary)"
        style={{
          opacity: p > 0.18 ? 1 : 0,
          transition:
            "cx 2000ms cubic-bezier(0.22,1,0.36,1), r 800ms ease, opacity 800ms ease",
        }}
      />
      <circle
        cx={pos.x}
        cy={pos.y}
        r="13"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1"
        style={{
          opacity: ring ? 0.4 : 0,
          transition: "cx 2000ms cubic-bezier(0.22,1,0.36,1), opacity 800ms ease",
        }}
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
      setProgress(0.8);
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
      setProgress(clamp01(p));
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

  const p = progress;

  return (
    <section id="top" ref={trackRef} className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden pt-20">
        <div className="mx-auto grid h-[calc(100svh-5rem)] max-w-[1400px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-10">
          <div className="flex flex-col justify-center py-16">
            <p
              className="eyebrow"
              style={{ opacity: p > 0.03 ? 1 : 0, transition: "opacity 1200ms ease" }}
            >
              Facilitación · Formación de facilitadores
            </p>

            <h1
              className="font-display mt-8 max-w-[15ch] text-[12vw] leading-[0.95] tracking-[0.01em] md:text-[5.4vw]"
              style={{
                opacity: p > 0.1 ? 1 : 0,
                transform: p > 0.1 ? "none" : "translateY(22px)",
                transition: "opacity 1500ms ease, transform 1500ms cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              Quizás no necesitas otra dinámica.
            </h1>

            <p
              className="mt-12 max-w-xl text-lg leading-snug text-muted-foreground md:text-2xl"
              style={{
                opacity: p > 0.58 ? 1 : 0,
                transform: p > 0.58 ? "none" : "translateY(14px)",
                transition: "opacity 1300ms ease, transform 1300ms cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              Quizás necesitas entender <span className="text-primary">por qué</span> sigues usando
              las mismas.
            </p>

            <div
              className="mt-14"
              style={{
                opacity: p > 0.72 ? 1 : 0,
                transform: p > 0.72 ? "none" : "translateY(12px)",
                transition: "opacity 1300ms ease, transform 1300ms cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <a
                href="#friccion"
                className="group inline-flex items-center gap-4 border border-border px-6 py-4 text-xs tracking-[0.22em] uppercase transition-colors hover:border-primary hover:text-primary"
              >
                Cuestiona cómo estás facilitando
                <span className="transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="relative hidden h-full items-center md:flex">
            <RightNarrative p={p} />
          </div>
        </div>

        <p
          className="eyebrow absolute bottom-8 left-5 md:left-10"
          style={{ opacity: p < 0.25 ? 0.7 : 0, transition: "opacity 800ms ease" }}
        >
          Desliza para observar
        </p>
      </div>
    </section>
  );
}
