import { useReveal } from "@/hooks/use-reveal";
import { site } from "@/content";

export function Ordinario() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section
      id="ordinario"
      ref={ref}
      data-visible={visible}
      className="relative flex min-h-svh items-center border-b border-border pt-20"
    >
      <div className="grid-field pointer-events-none absolute inset-0 opacity-40" />
      <div className="reveal relative mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10" data-visible={visible}>
        <p className="eyebrow">01 — Ordinario</p>
        <h1 className="font-display mt-8 max-w-[14ch] text-[13vw] leading-[0.92] md:text-[5.6vw]">
          Quizás no necesitas otra dinámica…
        </h1>
        <p className="mt-10 max-w-xl text-lg text-muted-foreground md:text-2xl">
          {site.tagline}
        </p>
        <a
          href="#llamado"
          className="group mt-14 inline-flex items-center gap-4 border border-border px-6 py-4 text-sm tracking-[0.16em] uppercase transition-colors hover:border-primary hover:text-primary"
        >
          Entrar
          <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
        </a>
      </div>
    </section>
  );
}
