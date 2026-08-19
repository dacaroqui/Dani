import { useRef, useState } from "react";

const words = ["¿Quién", "estás", "siendo", "cuando", "facilitas?"];
const shadows = ["¿Qué", "observas", "cuando", "nadie", "responde?"];

export function Diagnostico() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, on: false });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="diagnostico"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
          on: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
      className="relative overflow-hidden border-t border-border py-32 md:py-48"
    >
      <div className="grid-field absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.on ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)`,
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow">06 — Diagnóstico</p>

        <h2 className="font-display mt-8 max-w-4xl text-5xl leading-[1.02] md:text-8xl">
          {words.map((w, i) => (
            <span
              key={w}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="mr-4 inline-block cursor-default transition-colors duration-300"
              style={{ color: hovered === i ? "var(--primary)" : undefined }}
            >
              {hovered === i ? shadows[i] : w}
            </span>
          ))}
        </h2>

        <p className="mt-10 max-w-xl text-base text-muted-foreground md:text-xl">
          No te vamos a preguntar cuántas dinámicas conoces.
        </p>

        <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center">
          <a
            href="#contacto"
            className="group inline-flex items-center gap-4 bg-primary px-8 py-5 text-xs tracking-[0.22em] uppercase text-primary-foreground transition-transform duration-500 hover:-translate-y-1"
          >
            Descubre cómo estás facilitando
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </a>
          <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
            9 preguntas · 6 minutos · sin recetas
          </p>
        </div>
      </div>
    </section>
  );
}
