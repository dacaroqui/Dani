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

        <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
          <a
            href="#agenda"
            className="group bg-background p-8 transition-colors duration-500 hover:bg-graphite md:p-10"
          >
            <p className="eyebrow">Opción A — Diagnóstico con Dani</p>
            <p className="font-display mt-4 text-2xl leading-tight md:text-3xl">
              Una conversación que te devuelve preguntas, no un diagnóstico enlatado.
            </p>
            <p className="mt-4 text-xs tracking-[0.16em] uppercase text-muted-foreground">
              30 min · online · sin recetas
            </p>
            <span className="mt-8 inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-primary">
              Agendar conversación
              <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </a>

          <a
            href="mailto:hola@danijimenez.com?subject=Test%20de%20facilitaci%C3%B3n"
            className="group bg-background p-8 transition-colors duration-500 hover:bg-graphite md:p-10"
          >
            <p className="eyebrow">Opción B — Test gratuito</p>
            <p className="font-display mt-4 text-2xl leading-tight md:text-3xl">
              9 preguntas para ver desde dónde estás facilitando.
            </p>
            <p className="mt-4 text-xs tracking-[0.16em] uppercase text-muted-foreground">
              6 minutos · resultado inmediato · gratis
            </p>
            <span className="mt-8 inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase transition-colors group-hover:text-primary">
              Hacer el test
              <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
