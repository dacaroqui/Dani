import { useEffect, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { ModularScene } from "@/components/home/brand/modular";

/** La composición modular se pliega porque el scroll lo empuja; la frase manda. */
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
          q("[data-pliegue]"),
          { rotationY: 0, rotation: -6 },
          {
            rotationY: 52,
            rotation: 5,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 20%", scrub: 0.5 },
          },
        ),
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
      aria-label="Cómo trabajo"
      className="grain relative overflow-hidden bg-brand-green text-brand-paper"
    >
      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-28 md:grid-cols-[1fr_auto] md:px-10 md:py-44">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-brand-mint uppercase">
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

        <div className="mx-auto" style={{ perspective: "800px" }} aria-hidden>
          <div
            data-pliegue
            className="will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <ModularScene variant="square" animate={false} className="h-52 w-52 md:h-80 md:w-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
