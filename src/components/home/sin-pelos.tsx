import { useEffect, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { ModularScene } from "@/components/home/brand/modular";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * La banda modular abre la sección como cabecera-divisoria (el modelo que
 * le gusta al cliente: plana, a sangre, alineada a la rejilla, con grano).
 * Debajo, la frase como protagonista: tres bloques que se desplazan
 * lateralmente porque el usuario baja, y el remate empujado desde abajo.
 * Bloques de palabras completas, nunca letra a letra.
 */
export function SinPelos() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tweens = [
        gsap.fromTo(
          q("[data-linea='1']"),
          { x: "7vw" },
          {
            x: "-3vw",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        ),
        gsap.fromTo(
          q("[data-linea='2']"),
          { x: "-6vw" },
          {
            x: "4vw",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        ),
        gsap.fromTo(
          q("[data-linea='3']"),
          { x: "4vw" },
          {
            x: "-4vw",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        ),
        gsap.fromTo(
          q("[data-remate]"),
          { yPercent: 60, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-remate]", start: "top 88%" },
          },
        ),
      ];
      return () => {
        for (const t of tweens) {
          t.scrollTrigger?.kill();
          t.kill();
        }
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Sin pelos en la lengua"
      className="surface-violet relative overflow-hidden text-brand-paper"
    >
      <GeometricMesh variant="page" tone="violet" className="z-[1]" />
      {/* Cabecera-divisoria: la composición modular, plana y a sangre. */}
      <div className="grain relative z-[2] h-[140px] md:h-[200px]" aria-hidden>
        <ModularScene className="absolute inset-0 h-full w-full" />
        <GeometricMesh variant="band" tone="hero" className="z-[2]" />
      </div>

      <div className="grain relative z-[2]">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <p className="text-[13px] font-semibold tracking-[0.28em] text-brand-mint uppercase">
            Sin pelos en la lengua
          </p>

          <h2 className="font-titulo mt-10 text-[clamp(2.2rem,9.5vw,5rem)] leading-[1.02]">
            <span data-linea="1" className="block will-change-transform">
              Haces la reunión,
            </span>
            <span data-linea="2" className="block will-change-transform md:pl-[14%]">
              das el feedback,
            </span>
            <span data-linea="3" className="block will-change-transform">
              presentas en inglés... y algo no pasa.
            </span>
          </h2>

          <p
            data-remate
            className="font-titulo mt-16 max-w-[18ch] text-[clamp(1.8rem,7.5vw,3.25rem)] leading-[1.05] md:mt-24"
          >
            No es falta de ganas. <span className="text-brand-mint">Es cómo interactúas.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
