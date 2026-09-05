import { useReveal } from "@/hooks/use-reveal";
import { Octahedron } from "@/components/site/octahedron";
import { site } from "@/content";

export function Llamado() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);

  return (
    <section id="llamado" ref={ref} className="border-t border-border">
      <div className="mx-auto grid min-h-[88svh] max-w-[1400px] items-center gap-10 px-5 py-20 md:grid-cols-[1fr_1fr] md:px-10">
        <div className="reveal" data-visible={visible}>
          <p className="eyebrow">02 — Llamado</p>
          <h2 className="font-display mt-6 max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
            Todo lo importante ocurre en una interacción.
          </h2>
          <p className="mt-8 max-w-md text-base text-muted-foreground md:text-lg">
            Fuera, geometría. Dentro, algo vivo. El octaedro no es un logo: es la forma de mirar —
            {site.axis.join(" → ")}.
          </p>
        </div>
        <Octahedron className="mx-auto h-[58vw] max-h-[460px] w-full max-w-[460px] md:h-[420px]" />
      </div>
    </section>
  );
}
