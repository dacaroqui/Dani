import { useReveal } from "@/hooks/use-reveal";
import { DualProductAccordion } from "@/components/site/product-accordion";

export function Aliados() {
  const { ref, visible } = useReveal<HTMLElement>(0.12);

  return (
    <section id="aliados" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">05 — Aliados</p>
        <h2 className="font-display mt-6 max-w-3xl text-4xl leading-tight md:text-7xl">
          Dos líneas. Un solo criterio.
        </h2>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Inglés en teal. Interacciones en ocre que tiende a verde. Una tarjeta abierta a la vez.
        </p>
        <DualProductAccordion />
      </div>
    </section>
  );
}
