import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import dani from "@/assets/dani-retrato.png.asset.json";
import { assetUrl, onAssetError } from "@/lib/asset";
import { figures, site } from "@/content";

export function Confianza() {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section id="confianza" ref={ref} className="border-t border-border">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-10 md:py-32">
        <div className="reveal relative" data-visible={visible}>
          <div className="absolute -top-5 -left-5 hidden h-20 w-20 border-t border-l border-primary md:block" />
          <img
            src={assetUrl(dani.url)}
            alt="Retrato de Dani Jiménez"
            className="w-full object-cover"
            style={{ clipPath: "polygon(0 0, 100% 5%, 100% 100%, 0 95%)" }}
            onError={(e) => onAssetError(e.currentTarget, dani.url)}
          />
        </div>

        <div className="reveal" data-visible={visible} style={{ transitionDelay: "80ms" }}>
          <p className="eyebrow">03 — Confianza</p>
          <h2 className="font-display mt-4 text-5xl leading-[1.02] md:text-7xl">{site.name}</h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            26 años, 6 países. Forma a quienes sostienen grupos: no para entregar más herramientas,
            sino para devolver el criterio de decidir en el momento en que la sala se sale del plan.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4 border-y border-border py-8">
            {figures.map((f) => (
              <div key={f.l}>
                <p className="font-display text-4xl leading-none md:text-5xl">{f.n}</p>
                <p className="mt-2 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">{f.l}</p>
              </div>
            ))}
          </div>
          <Link
            to="/sobre-dani"
            className="hover-shift mt-8 inline-flex text-sm tracking-[0.16em] uppercase text-muted-foreground hover:text-primary"
          >
            Sobre Dani →
          </Link>
        </div>
      </div>
    </section>
  );
}
