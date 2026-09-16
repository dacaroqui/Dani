import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { MarkSpin } from "@/components/site/umbral-form";

export function Umbral() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section id="umbral" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">04 — Umbral</p>
        <p className="mt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          Te has preguntado
        </p>
        <h2 className="font-display mt-4 whitespace-nowrap text-[clamp(1.05rem,4.8vw,4.5rem)] leading-none tracking-tight">
          ¿Qué tan deformado estás?
        </h2>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="max-w-xl text-lg text-muted-foreground">
              A veces es miedo. A veces es resolver como siempre, porque una vez funcionó, sin preguntar si eso aún cambia algo.
            </p>
            <p className="mt-8 max-w-xl text-base text-foreground/80">
              Equipo trabado. Decisión difícil. Feedback que se pone feo. Dos que no fluyen.
            </p>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">
              Interacción: lo que pasa entre gente cuando hay que avanzar.
            </p>
            <p className="mt-10 max-w-xl text-base text-muted-foreground">
              Por eso creamos dos líneas de trabajo.
            </p>
            <ul className="mt-6 max-w-xl space-y-5">
              <li>
                <Link
                  to="/ingles"
                  className="group flex items-start gap-3.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 border border-teal"
                    aria-hidden
                  />
                  <span>
                    <span className="eyebrow text-teal">English</span>
                    <span className="mt-1 block text-base leading-snug">
                      Cuando el idioma tensó la sala.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/interacciones"
                  className="group flex items-start gap-3.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 border border-primary"
                    aria-hidden
                  />
                  <span>
                    <span className="eyebrow text-primary">Interacciones</span>
                    <span className="mt-1 block text-base leading-snug">
                      Cuando la dinámica ya no alcanza.
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          <MarkSpin className="mx-auto h-[300px] w-full max-w-[420px] lg:sticky lg:top-28 lg:h-[420px]" />
        </div>
      </div>
    </section>
  );
}
