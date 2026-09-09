import { useReveal } from "@/hooks/use-reveal";
import { pathSteps } from "@/content";

export function Transformacion() {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section id="transformacion" ref={ref} className="relative border-t border-border py-28 md:py-40">
      <div className="reveal mx-auto max-w-[1400px] px-5 md:px-10" data-visible={visible}>
        <p className="eyebrow">08 — Transformación</p>
        <h2 className="font-display mt-6 whitespace-nowrap text-[clamp(0.78rem,3.05vw,3.75rem)] leading-none tracking-tight">
          De la deformación al criterio, en tres pasos.
        </h2>
        <div className="relative mt-20">
          <div
            aria-hidden
            className="absolute top-[5px] right-[16.666%] left-[16.666%] h-px bg-border"
          />
          <ol className="grid grid-cols-3 gap-3 md:gap-8">
            {pathSteps.map((s) => (
              <li key={s.name} className="relative text-center">
                <span
                  aria-hidden
                  className="relative z-10 mx-auto block h-2.5 w-2.5 rounded-full bg-primary"
                />
                <p className="eyebrow mt-6">{s.n}</p>
                <h3 className="font-display mt-2 text-lg leading-tight md:text-3xl">{s.name}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[11px] leading-relaxed text-muted-foreground md:text-sm">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
