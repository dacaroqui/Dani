import { useReveal } from "@/hooks/use-reveal";
import { DualProductAccordion } from "@/components/site/product-accordion";

export function Aliados() {
  const { ref, visible } = useReveal<HTMLElement>(0.12);

  return (
    <section id="aliados" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">05 — Aliados</p>
        <h2 className="font-display mt-6 whitespace-nowrap text-[clamp(1.2rem,4.8vw,4.5rem)] leading-none tracking-tight">
          Dos líneas. Un solo criterio.
        </h2>
        <DualProductAccordion />
      </div>
    </section>
  );
}
