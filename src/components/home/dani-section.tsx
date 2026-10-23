import { useId } from "react";
import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { DaniStarHalves } from "@/components/home/brand/dani-star";
import { GeometricMesh } from "@/components/site/geometric-mesh";
import dani from "@/assets/dani-retrato.png.asset.json";
import { assetUrl, onAssetError } from "@/lib/asset";

/**
 * Editorial sobre papel: el símbolo de la marca ancla la sección y la
 * malla nace de sus cuatro puntas. Retrato desplazado, grano quieto.
 */
export function DaniSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);
  const starId = useId().replace(/[:]/g, "");

  return (
    <section
      ref={ref}
      id="dani"
      aria-label="Sobre Dani"
      className="pattern-quiet relative overflow-hidden bg-brand-paper text-brand-ink"
    >
      <GeometricMesh variant="radiate" tone="paper" className="z-[1]" />
      <div
        className="reveal relative z-10 mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-40"
        data-visible={visible}
      >
        <div className="relative">
          <div
            data-mesh-origin
            className="mb-8 w-[92px] md:mb-10 md:w-[128px]"
          >
            <svg viewBox="-50 -50 100 100" className="h-full w-full overflow-visible" aria-hidden>
              <linearGradient
                id={starId}
                x1="-46"
                y1="46"
                x2="40"
                y2="-28"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#347356" />
                <stop offset="1" stopColor="#D1F1AE" />
              </linearGradient>
              <DaniStarHalves gradId={starId} solidFill="#60568B" baseFill="#FFFFFF" />
            </svg>
          </div>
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
