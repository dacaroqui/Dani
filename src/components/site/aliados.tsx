import { useReveal } from "@/hooks/use-reveal";
import { DualProductAccordion } from "@/components/site/product-accordion";

export function Aliados() {
  const { ref, visible } = useReveal<HTMLElement>(0.12);

  return (
    <section id="aliados" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">05 — Productos</p>
        <h2 className="font-display mt-6 whitespace-nowrap text-[clamp(1.05rem,4.2vw,4.5rem)] leading-none tracking-tight">
          Soltar el sesgo. Liderar lo que importa.
        </h2>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
          Los productos de Points of Interactions nacen de esa idea: la interacción y el
          relacionamiento primero; la metodología, después. Dos líneas de trabajo — Inglés e
          Interacciones.
        </p>
        <DualProductAccordion />
      </div>
    </section>
  );
}
