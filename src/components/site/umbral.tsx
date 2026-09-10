import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { UmbralForm } from "@/components/site/umbral-form";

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
              La mayoría no lo nota: sigue como siempre hasta que la sala se sale del plan. Ahí sí hay una salida.
            </p>
            <div className="mt-12 grid gap-5">
              <Link
                to="/test"
                className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10"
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
                className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10"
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
          <UmbralForm className="mx-auto h-[300px] w-full max-w-[420px] lg:sticky lg:top-28 lg:h-[420px]" />
        </div>
      </div>
    </section>
  );
}
