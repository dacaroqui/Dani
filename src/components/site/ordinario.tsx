import { useReveal } from "@/hooks/use-reveal";
import { site } from "@/content";

export function Ordinario() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section id="ordinario" ref={ref} className="relative min-h-svh border-b border-border pt-20">
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1400px] items-center px-5 md:px-10">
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
        </div>
        <div className="pointer-events-none absolute top-1/2 right-5 hidden w-[min(40vw,320px)] -translate-y-1/2 lg:right-10 lg:block">
          <div className="relative motion-safe:animate-mark-float">
            <img src="/favicon.svg?v=2" alt="" aria-hidden className="relative z-10 w-full" />
            <span
              aria-hidden
              className="absolute bottom-[6%] left-1/2 z-0 h-[10%] w-[58%] -translate-x-1/2 rounded-[100%] bg-primary/30 blur-md motion-safe:animate-mark-glow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
