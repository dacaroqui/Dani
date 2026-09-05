import { useReveal } from "@/hooks/use-reveal";
import { pathSteps } from "@/content";

export function Transformacion() {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section id="transformacion" ref={ref} className="relative border-t border-border py-28 md:py-40">
      <div className="reveal mx-auto max-w-[1400px] px-5 md:px-10" data-visible={visible}>
        <p className="eyebrow">08 — Transformación</p>
        <h2 className="font-display mt-6 max-w-3xl text-4xl leading-tight md:text-7xl">
          Un recorrido corto. No cinco silos.
        </h2>
        <div className="relative mt-20 md:pl-10">
          <div className="absolute top-0 bottom-0 left-0 hidden w-px bg-border md:block" />
          {pathSteps.map((s) => (
            <div
              key={s.name}
              className="group relative grid gap-4 border-b border-border py-10 md:grid-cols-[120px_1fr_1fr] md:items-baseline md:gap-10"
            >
              <span className="absolute -left-[7px] top-12 hidden h-[7px] w-[7px] rounded-full bg-border transition-colors duration-500 group-hover:bg-primary md:block" />
              <p className="eyebrow">{s.n}</p>
              <h3 className="font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-primary md:text-5xl">
                {s.name}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
