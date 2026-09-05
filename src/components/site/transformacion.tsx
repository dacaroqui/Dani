import { useReveal } from "@/hooks/use-reveal";
import { pathSteps } from "@/content";

export function Transformacion() {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section id="transformacion" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">08 — Transformación</p>
        <h2 className="font-display mt-6 max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
          Un recorrido corto. No cinco silos.
        </h2>
        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px bg-border md:block" />
          {pathSteps.map((s, i) => (
            <div key={s.name} className="relative">
              <span className="relative z-10 mb-6 flex h-3 w-3 rounded-full bg-primary" />
              <p className="eyebrow">
                {s.n}
                {i < pathSteps.length - 1 ? " →" : ""}
              </p>
              <h3 className="font-display mt-3 text-3xl md:text-4xl">{s.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
