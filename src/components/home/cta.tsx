import { useReveal } from "@/hooks/use-reveal";
import { Link } from "@tanstack/react-router";
import { DaniStar } from "@/components/home/brand/dani-star";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * Cierre: el degradado de transición entre estados con grano — la
 * referencia maestra de textura y limpieza del sitio. La estrella Dani
 * como acento único (versión blanca sobre el degradado oscuro), la
 * invitación grande y el botón: cada elemento comunica.
 */
export function Cta() {
  const { ref, visible } = useReveal<HTMLElement>(0.25);

  return (
    <section
      ref={ref}
      id="hablemos"
      aria-label="Hablemos"
      className="grain gradient-estado relative overflow-hidden text-brand-paper"
    >
      <GeometricMesh variant="edge" tone="gradient" className="z-[1] top-auto h-[42%] bottom-0" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
        <div className="reveal" data-visible={visible}>
          <DaniStar mono="#F2F2F2" className="mb-10 h-14 w-auto md:h-20" />
          <h2 className="font-titulo max-w-[16ch] text-[clamp(2.4rem,10.5vw,4.9rem)] leading-[1.02] text-balance">
            Cuéntame qué interacción quieres cambiar.
          </h2>
          <p className="mt-8 max-w-lg text-lg font-medium text-brand-paper/85 md:text-2xl">
            Empecemos por una conversación.
          </p>
          <Link
            to="/contacto"
            className="group mt-12 inline-flex items-center gap-4 rounded-xl bg-brand-mint px-10 py-5 text-base font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
          >
            Hablemos
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
