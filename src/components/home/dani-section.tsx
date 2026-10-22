import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { StarField } from "@/components/home/brand/dani-star";
import dani from "@/assets/dani-retrato.png.asset.json";
import { assetUrl, onAssetError } from "@/lib/asset";

/**
 * Editorial limpio sobre blanco: la frase de Dani protagonista, el retrato
 * desplazado y, detrás, el teselado del símbolo como marca de agua.
 */
export function DaniSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section
      ref={ref}
      id="dani"
      aria-label="Sobre Dani"
      className="pattern-quiet relative overflow-hidden bg-brand-paper text-brand-ink"
    >
      <div
        className="reveal relative z-10 mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-40"
        data-visible={visible}
      >
        <div className="relative">
          <p className="text-[13px] font-bold tracking-[0.28em] text-brand-green uppercase">
            Dani Jiménez
          </p>
          <blockquote className="font-titulo relative z-10 mt-8 max-w-[24ch] text-[clamp(1.7rem,7.2vw,2.6rem)] leading-[1.08]">
            Soy Dani. Te muestro diferentes mapas para que tú armes el tuyo, ayudo a calibrar la
            brújula y genero la incomodidad necesaria para que te muevas en el territorio.
          </blockquote>
          <Link
            to="/sobre-dani"
            className="mt-10 inline-flex text-sm font-semibold tracking-[0.2em] text-brand-violet uppercase underline-offset-4 transition-colors hover:text-brand-green hover:underline"
          >
            Conocer a Dani →
          </Link>
        </div>

        <div className="relative md:-mt-10 md:translate-x-6">
          {/* Marca de agua: el teselado del símbolo, contenido tras el
              marco de la foto. */}
          <div aria-hidden className="grain absolute -inset-10 z-0 opacity-[0.08]">
            <StarField className="h-full w-full" cell={96} />
          </div>
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 h-full w-full rotate-2 bg-brand-mint"
          />
          <img
            src={assetUrl(dani.url)}
            alt="Retrato de Dani Jiménez"
            loading="lazy"
            className="relative w-full object-cover"
            style={{ clipPath: "polygon(0 4%, 96% 0, 100% 96%, 4% 100%)" }}
            onError={(e) => onAssetError(e.currentTarget, dani.url)}
          />
        </div>
      </div>
    </section>
  );
}
