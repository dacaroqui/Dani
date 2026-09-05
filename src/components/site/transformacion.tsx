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
        <div className="mt-16 grid grid-cols-3 gap-3 md:gap-6">
          {pathSteps.map((s) => (
            <div
              key={s.name}
              className="rounded-2xl border border-border bg-card p-4 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] md:p-8"
            >
              <p className="eyebrow">{s.n}</p>
              <h3 className="font-display mt-3 text-base leading-tight md:text-3xl">{s.name}</h3>
              <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground md:text-sm">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
