import { useEffect, useId, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import {
  DaniStarHalves,
  GreenGradientDefs as StarGradientDefs,
} from "@/components/home/brand/dani-star";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * Hero: columnas, malla tenue y la estrella partida como único símbolo
 * focal (con base limpia). Sin cápsulas, bolitas ni semicírculos.
 *
 * 0. Intro: las columnas suben y el titular entra.
 * 1. La estrella se junta como marca del cambio.
 * 2. Las columnas ceden hacia arriba.
 * 3. El bloque violeta sube y engancha con Sin Pelos.
 */
export function ScrollStory() {
  const rootRef = useRef<HTMLElement>(null);
  const starId = useId().replace(/[:]/g, "");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const starSplit = () => Math.round(window.innerWidth * 0.06) + 56;
      const isMobile = () => window.innerWidth < 768;

      gsap.set(q("[data-col]"), { yPercent: () => (isMobile() ? 30 : 101) });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });
      gsap.set(q("[data-star-solid]"), { x: () => starSplit(), rotation: 12, opacity: 0 });
      gsap.set(q("[data-star-grad]"), { x: () => -starSplit(), rotation: -12, opacity: 0 });
      gsap.set(q("[data-star-base]"), { opacity: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-col]"), { yPercent: 0, duration: 0.65, stagger: 0.09 }, 0.15);
      intro.to(
        q("[data-word]"),
        { yPercent: 0, duration: 0.5, stagger: 0.11, ease: "power2.out" },
        0.55,
      );
      intro.to(q("[data-sub]"), { opacity: 1, y: 0, duration: 0.45 }, 1.0);
      intro.to(
        q("[data-star-solid], [data-star-grad]"),
        { x: 0, rotation: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
        0.7,
      );
      intro.to(q("[data-star-base]"), { opacity: 1, duration: 0.5, ease: "power2.out" }, 0.7);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.1 : 2.6))}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(q("[data-headline]"), { yPercent: -24, opacity: 0, duration: 0.7 }, 1.4);
      tl.to(q("[data-star-base]"), { opacity: 0, duration: 0.4 }, 1.4);
      tl.to(q("[data-star-solid]"), { x: () => starSplit(), opacity: 0, duration: 0.5 }, 1.4);
      tl.to(q("[data-star-grad]"), { x: () => -starSplit(), opacity: 0, duration: 0.5 }, 1.45);
      tl.fromTo(
        q("[data-col='0']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        1.4,
      );
      tl.fromTo(
        q("[data-col='1']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        1.52,
      );
      tl.fromTo(
        q("[data-col='2']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        1.64,
      );
      tl.fromTo(
        q("[data-bloque]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power2.inOut",
          immediateRender: false,
        },
        2.3,
      );
      tl.to({}, { duration: 0.2 }, 3.2);

      return () => {
        intro.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} aria-label="Moldear Interacciones Conscientes">
      <div className="grain relative h-svh overflow-hidden bg-brand-paper">
        <GeometricMesh variant="hero" className="z-[5]" />

        <div aria-hidden className="absolute inset-0 z-10">
          <div
            data-col="0"
            className="surface-lavender absolute inset-y-0 left-[60%] w-[15%] md:left-[56%] md:w-[17%]"
          />
          <div
            data-col="1"
            className="surface-mint absolute inset-y-0 left-[75%] w-[10%] md:left-[73%] md:w-[11%]"
          />
          <div
            data-col="2"
            className="surface-green absolute inset-y-0 left-[85%] w-[15%] md:left-[84%] md:w-[16%]"
          />

          <div className="pointer-events-none absolute top-[13%] left-[56%] z-20 w-[26vw] md:top-[8%] md:left-[36%] md:w-[9vw] md:max-w-[120px]">
            <svg viewBox="-50 -50 100 100" className="h-full w-full overflow-visible" aria-hidden>
              <StarGradientDefs id={starId} />
              <DaniStarHalves gradId={starId} solidFill="#F2F2F2" baseFill="#FFFFFF" />
            </svg>
          </div>
        </div>

        <div
          data-headline
          className="absolute inset-x-5 bottom-[6%] z-20 md:left-[6%] md:max-w-[52%]"
        >
          <h1 className="font-titulo text-brand-ink text-[clamp(2.9rem,13.5vw,6rem)] leading-[0.94]">
            <span className="block overflow-hidden">
              <span data-word className="block">
                Moldear
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-word className="block">
                Interacciones
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-word className="block text-brand-green">
                Conscientes
              </span>
            </span>
          </h1>
          <p data-sub className="mt-6 max-w-md text-base font-medium text-brand-violet md:text-xl">
            La cultura de interacción no se hereda. Se construye, y construirla duele.
          </p>
        </div>

        <div
          data-bloque
          aria-hidden
          className="surface-violet absolute inset-0 z-30"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        />
      </div>
    </section>
  );
}
