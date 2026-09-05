import { useReveal } from "@/hooks/use-reveal";
import { site } from "@/content";

export function Ordinario() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section id="ordinario" ref={ref} className="relative min-h-svh border-b border-border pt-20">
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-[1400px] items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-10">
        <div className="reveal flex flex-col justify-center py-16" data-visible={visible}>
          <p className="eyebrow">01 — Ordinario</p>
          <p className="mt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            Facilitación · Formación de facilitadores
          </p>
          <h1 className="font-display mt-8 max-w-[15ch] text-[12vw] leading-[0.95] tracking-[0.01em] md:text-[5.4vw]">
            Quizás no necesitas otra dinámica…
          </h1>
          <p className="mt-12 max-w-xl text-lg leading-snug text-muted-foreground md:text-2xl">
            {site.tagline}
          </p>
          <a
            href="#llamado"
            className="group mt-14 inline-flex items-center gap-4 border border-border px-6 py-4 text-xs tracking-[0.22em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Cuestiona cómo estás facilitando
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </a>
        </div>
        <div className="relative hidden h-full min-h-[50vh] md:block">
          <div className="grid-field absolute inset-0 opacity-70" />
        </div>
      </div>
      <p className="eyebrow absolute bottom-8 left-5 md:left-10">Desliza para observar</p>
    </section>
  );
}
