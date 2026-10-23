import { useEffect, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { ModularScene } from "@/components/home/brand/modular";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * La banda modular abre la sección como cabecera-divisoria plana (el
 * modelo de Sin Pelos): ya no hay cruce de color que contar porque llega
 * desde Interactions in English — misma familia verde. El cruce violeta →
 * verde con las mitades que se juntan vive ahora en la costura IMV→Inglés.
 * Debajo, la frase manda; el texto se desplaza lateralmente con el scroll.
 */
export function ComoTrabajo() {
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
          q("[data-frase='2']"),
          { x: "-5vw" },
          {
            x: "5vw",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        ),
        gsap.fromTo(
          q("[data-raiz]"),
          { yPercent: 50, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-raiz]", start: "top 88%" },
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
      id="como-trabajo"
      aria-label="Cómo trabajo"
      className="surface-green relative overflow-hidden text-brand-paper"
    >
      <GeometricMesh variant="strategy" tone="green" className="z-[1]" />
      {/* Cabecera-divisoria: la composición modular plana, a sangre, en la
          familia verde que continúa desde Inglés. */}
      <div className="grain relative z-[2] h-[160px] md:h-[220px]" aria-hidden>
        <ModularScene palette="greens" className="absolute inset-0 h-full w-full" />
        <GeometricMesh variant="band" tone="hero" />
      </div>

      <div className="grain relative z-[2]">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <p className="text-[13px] font-semibold tracking-[0.28em] text-brand-mint uppercase">
            Cómo trabajo
          </p>
          <h2 className="font-titulo mt-10 text-[clamp(2.3rem,10.5vw,4.7rem)] leading-[1.02]">
            <span data-frase="1" className="block">
              Aquí no se toma nota,
            </span>
            <span
              data-frase="2"
              className="block text-brand-mint will-change-transform md:pl-[10%]"
            >
              se toma parte.
            </span>
          </h2>
          <p
            data-raiz
            className="mt-14 max-w-md text-lg font-medium text-brand-paper/85 md:text-xl"
          >
            Ninguna semilla da fruto si se salta la raíz.
          </p>
        </div>
      </div>
    </section>
  );
}
