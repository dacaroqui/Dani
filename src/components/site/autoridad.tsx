import { useReveal } from "@/hooks/use-reveal";
import dani from "@/assets/dani-retrato.png.asset.json";

const figures = [
  { n: "26", l: "años facilitando" },
  { n: "6", l: "países" },
  { n: "+400", l: "procesos acompañados" },
];

const orgs = [
  "Universidades",
  "ONG internacionales",
  "Equipos de innovación",
  "Escuelas de facilitación",
  "Empresas B",
  "Administración pública",
];

const testimonios = [
  {
    pregunta: "¿Y si el problema no fuera la dinámica?",
    q: "Dejé de buscar dinámicas nuevas. Empecé a preguntarme para qué usaba las de siempre.",
    a: "Facilitadora, Bogotá",
  },
  {
    pregunta: "¿Qué pasa cuando la sala no responde?",
    q: "Nos enseñó a leer la sala. Eso no estaba en ningún manual que hubiéramos comprado.",
    a: "Responsable de aprendizaje, Madrid",
  },
];


export function Autoridad() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);

  return (
    <section id="dani" ref={ref} data-visible={visible} className="border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow">05 — Evidencia</p>

        <div className="mt-14 grid gap-14 md:grid-cols-[1fr_0.85fr] md:gap-20">
          <div className="reveal" data-visible={visible}>
            <div className="grid grid-cols-3 gap-6 border-y border-border py-10">
              {figures.map((f) => (
                <div key={f.l}>
                  <p className="font-display text-5xl leading-none md:text-7xl">{f.n}</p>
                  <p className="mt-3 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                    {f.l}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-display mt-10 text-3xl leading-tight md:text-5xl">
              Facilitadores. Coaches. Líderes.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Dani Jiménez forma a quienes sostienen grupos. Su trabajo no consiste en entregar más
              herramientas, sino en devolverle a cada facilitador la capacidad de decidir con
              criterio propio en el momento en que la sala se sale del plan.
            </p>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-8">
              {orgs.map((o) => (
                <li key={o} className="text-xs tracking-[0.14em] uppercase text-muted-foreground">
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal relative" data-visible={visible} style={{ transitionDelay: "160ms" }}>
            <div className="relative">
              <div className="absolute -top-6 -left-6 hidden h-24 w-24 border-t border-l border-primary md:block" />
              <img
                src={dani.url}
                alt="Retrato editorial de Dani Jiménez"
                loading="lazy"
                className="w-full object-cover"
                style={{ clipPath: "polygon(0 0, 100% 6%, 100% 100%, 0 94%)" }}
              />
              <div className="absolute -right-4 -bottom-6 hidden h-32 w-px bg-primary md:block" />
            </div>
            <p className="mt-6 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
              Dani Jiménez — observación como método
            </p>

          </div>
        </div>

        {/* Voces: banda ancha e interactiva, sin espacio muerto a la izquierda */}
        <div className="reveal mt-24 border-t border-border" data-visible={visible}>
          {testimonios.map((t, i) => (
            <article
              key={t.a}
              className="group relative grid gap-6 border-b border-border py-12 md:grid-cols-[0.42fr_1fr] md:gap-12 md:py-16"
            >
              <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} — Voz</p>
                <p className="font-display mt-4 text-2xl leading-tight text-muted-foreground transition-colors duration-500 group-hover:text-primary md:text-3xl">
                  {t.pregunta}
                </p>
                <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                  {t.a}
                </p>
              </div>
              <blockquote>
                <p className="font-display text-3xl leading-[1.15] transition-transform duration-700 group-hover:translate-x-2 md:text-5xl">
                  “{t.q}”
                </p>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

