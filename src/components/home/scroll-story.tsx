import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, ptsToPath, semiPts, type Pt } from "@/lib/shape-morph";
import { FAMILY } from "@/lib/brand";
import { GreenGradientDefs } from "@/components/home/brand/modular";
import {
  DaniStarHalves,
  GreenGradientDefs as StarGradientDefs,
} from "@/components/home/brand/dani-star";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * Hero: columnas + bola verde + semicírculo violeta (la bola se deforma
 * a semicírculo) y la estrella partida como único símbolo focal. La
 * cápsula suelta sobre la columna verde no se pinta. La malla tenue
 * queda detrás, como hilo conductor.
 *
 * 0. Intro: las columnas suben, la bola y el semicírculo entran, el titular.
 * 1. La bola se acerca al semicírculo.
 * 2. El semicírculo responde cambiando de orientación.
 * 3. La bola se deforma a semicírculo; la estrella se junta.
 * 4. Las columnas ceden hacia arriba.
 * 5. El bloque violeta sube y engancha con Sin Pelos.
 */
const N = 72;
const BIG = { cx: 50, cy: 50, r: 44 };

function semiFacingLeftPts(cx: number, cy: number, r: number, n: number): Pt[] {
  return semiPts(cx, cy, r, n).map((p) => ({ x: cx + (p.y - cy), y: cy - (p.x - cx) }));
}

export function ScrollStory() {
  const rootRef = useRef<HTMLElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const gradId = useId().replace(/[:]/g, "");
  const starId = useId().replace(/[:]/g, "");
  const violetGradId = useId().replace(/[:]/g, "");

  const circle = useMemo(() => circlePts(BIG.cx, BIG.cy, BIG.r, N), []);
  const semiLeft = useMemo(() => semiFacingLeftPts(BIG.cx, BIG.cy, BIG.r, N), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const morph = { t: 0 };
      const applyMorph = () => {
        circlePathRef.current?.setAttribute("d", ptsToPath(morphPts(circle, semiLeft, morph.t)));
      };

      const offLeft = () => -Math.round(window.innerWidth * 0.8);
      const offRight = () => Math.round(window.innerWidth * 0.8);
      const starSplit = () => Math.round(window.innerWidth * 0.06) + 56;
      const isMobile = () => window.innerWidth < 768;

      gsap.set(q("[data-col]"), { yPercent: () => (isMobile() ? 18 : 22) });
      gsap.set(q("[data-circle]"), { x: offLeft, rotation: -40 });
      gsap.set(q("[data-semi]"), { x: offRight, rotation: 28 });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });
      gsap.set(q("[data-star-solid]"), { x: () => starSplit(), rotation: 12, opacity: 0 });
      gsap.set(q("[data-star-grad]"), { x: () => -starSplit(), rotation: -12, opacity: 0 });
      gsap.set(q("[data-star-base]"), { opacity: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-col]"), { yPercent: 0, duration: 0.65, stagger: 0.09 }, 0.15);
      intro.to(q("[data-circle]"), { x: 0, rotation: 0, duration: 0.7 }, 0.45);
      intro.to(q("[data-semi]"), { x: 0, rotation: 0, duration: 0.7 }, 0.6);
      intro.to(
        q("[data-word]"),
        { yPercent: 0, duration: 0.5, stagger: 0.11, ease: "power2.out" },
        0.6,
      );
      intro.to(q("[data-sub]"), { opacity: 1, y: 0, duration: 0.45 }, 1.05);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.4 : 3))}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        q("[data-circle]"),
        { x: 0 },
        { x: 64, duration: 0.6, ease: "power1.inOut", immediateRender: false },
        0.3,
      );
      tl.fromTo(
        q("[data-semi]"),
        { rotation: 0, x: 0 },
        { rotation: -14, x: -28, duration: 0.7, ease: "power1.inOut", immediateRender: false },
        0.9,
      );
      tl.to(morph, { t: 1, duration: 0.8, onUpdate: applyMorph }, 1.6);
      tl.to(
        q("[data-star-solid], [data-star-grad]"),
        { x: 0, rotation: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        1.7,
      );
      tl.to(q("[data-star-base]"), { opacity: 1, duration: 0.45, ease: "power2.out" }, 1.7);

      tl.to(q("[data-headline]"), { yPercent: -24, opacity: 0, duration: 0.7 }, 2.5);
      tl.to(q("[data-star-base]"), { opacity: 0, duration: 0.4 }, 2.5);
      tl.to(q("[data-star-solid]"), { x: () => starSplit(), opacity: 0, duration: 0.5 }, 2.5);
      tl.to(q("[data-star-grad]"), { x: () => -starSplit(), opacity: 0, duration: 0.5 }, 2.55);
      tl.fromTo(
        q("[data-col='0']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        2.5,
      );
      tl.fromTo(
        q("[data-col='1']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        2.62,
      );
      tl.fromTo(
        q("[data-col='2']"),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.9, immediateRender: false },
        2.74,
      );
      tl.to(q("[data-semi]"), { y: () => -window.innerHeight * 0.8, duration: 0.9 }, 2.7);
      tl.to(
        q("[data-circle]"),
        { y: () => -window.innerHeight * 0.8, duration: 0.9, ease: "power1.in" },
        2.75,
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
        3.6,
      );
      tl.to({}, { duration: 0.2 }, 4.5);

      return () => {
        intro.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [circle, semiLeft]);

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

          <div
            data-circle
            className="absolute top-[6%] left-[-6%] aspect-square w-[40vw] max-w-[220px] md:top-[7%] md:left-[-2%] md:w-[30vw] md:max-w-[400px]"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
              <GreenGradientDefs id={gradId} />
              <path ref={circlePathRef} d={ptsToPath(circle)} fill={`url(#${gradId})`} />
            </svg>
          </div>

          <div
            data-semi
            className="absolute top-[12%] left-[46%] aspect-square w-[32vw] max-w-[180px] md:top-[15%] md:left-[41%] md:w-[24vw] md:max-w-[330px]"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
              <defs>
                <linearGradient id={violetGradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={FAMILY.violet.light} />
                  <stop offset="0.5" stopColor={FAMILY.violet.base} />
                  <stop offset="1" stopColor={FAMILY.violet.deep} />
                </linearGradient>
              </defs>
              <path d="M 50 6 A 44 44 0 0 1 50 94 Z" fill={`url(#${violetGradId})`} />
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
