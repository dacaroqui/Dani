import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";

export function Umbral() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section id="umbral" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">04 — Umbral</p>
        <h2 className="font-display mt-6 max-w-[16ch] text-4xl leading-[1.05] md:text-7xl">
          ¿Qué tan deformado estás?
        </h2>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          Un test de autoobservación. Entras directo a las preguntas. El correo no es la puerta.
        </p>
        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
          <Link
            to="/test"
            className="group bg-background p-8 transition-colors hover:bg-graphite md:p-10"
          >
            <p className="eyebrow">Test</p>
            <p className="font-display mt-4 text-2xl md:text-3xl">Empezar ahora</p>
            <p className="mt-3 text-sm text-muted-foreground">5 preguntas · resultado inmediato · sin registro</p>
            <span className="mt-8 inline-flex text-sm tracking-[0.16em] text-primary uppercase">
              Hacer el test
              <span className="ml-3 transition-transform group-hover:translate-x-2">→</span>
            </span>
          </Link>
          <Link
            to="/contacto"
            className="group bg-background p-8 transition-colors hover:bg-graphite md:p-10"
          >
            <p className="eyebrow">Conversar</p>
            <p className="font-display mt-4 text-2xl md:text-3xl">Hablar con Dani</p>
            <p className="mt-3 text-sm text-muted-foreground">30 min · online · sin receta</p>
            <span className="mt-8 inline-flex text-sm tracking-[0.16em] uppercase transition-colors group-hover:text-primary">
              Escribir
              <span className="ml-3 transition-transform group-hover:translate-x-2">→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
