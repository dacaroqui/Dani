import { useReveal } from "@/hooks/use-reveal";

const steps = [
  {
    stage: "Explorar",
    name: "Carpeta de Actividades Portátiles",
    text: "Un punto de partida: recursos listos para la sala, con la pregunta de para qué los usas.",
  },
  {
    stage: "Ampliar criterio",
    name: "Flow Learning",
    text: "Diseño de experiencias de aprendizaje que sostienen el ritmo del grupo, no el del guion.",
  },
  {
    stage: "Comprender",
    name: "FARO",
    text: "El marco de criterio: leer la sala, decidir la intervención y saber cuándo no intervenir.",
  },
  {
    stage: "Transformar",
    name: "Mentoring / Coaching",
    text: "Acompañamiento uno a uno sobre tu práctica real, con tus grupos y tus puntos ciegos.",
  },
  {
    stage: "Profundizar · Consolidar",
    name: "Desarrollo profesional",
    text: "Trayectoria larga: comunidad, supervisión y práctica deliberada sostenida en el tiempo.",
  },
];

function Step({ s, i }: { s: (typeof steps)[number]; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.35);
  return (
    <div
      ref={ref}
      data-visible={visible}
      className="reveal group relative grid gap-4 border-b border-border py-10 md:grid-cols-[120px_1fr_1fr] md:items-baseline md:gap-10"
      style={{ transitionDelay: `${i * 60}ms` }}
    >
      <span className="absolute -left-[7px] top-12 hidden h-[7px] w-[7px] rounded-full bg-border transition-colors duration-500 group-hover:bg-primary md:block" />
      <p className="eyebrow">{s.stage}</p>
      <h3 className="font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-primary md:text-5xl">
        {s.name}
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{s.text}</p>
    </div>
  );
}

export function Ecosistema() {
  return (
    <section id="ecosistema" className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow">04 — Ecosistema de aprendizaje</p>
        <h2 className="font-display mt-6 max-w-3xl text-4xl leading-tight md:text-7xl">
          No son cursos sueltos. Es un recorrido con distintos niveles de profundidad.
        </h2>

        <div className="relative mt-20 md:pl-10">
          <div className="absolute top-0 bottom-0 left-0 hidden w-px bg-border md:block" />
          {steps.map((s, i) => (
            <Step key={s.name} s={s} i={i} />
          ))}
        </div>

        <a
          href="#contacto"
          className="hover-shift mt-12 inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase text-muted-foreground transition-colors hover:text-primary"
        >
          Ver cuál encaja contigo →
        </a>
      </div>
    </section>
  );
}
