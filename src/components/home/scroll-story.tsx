import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, ptsToPath, semiPts, type Pt } from "@/lib/shape-morph";
import { FAMILY } from "@/lib/brand";
import { GreenGradientDefs } from "@/components/home/brand/modular";
import {
  DaniStarHalves,
  GreenGradientDefs as StarGradientDefs,
} from "@/components/home/brand/dani-star";
import { StarCampo } from "@/components/home/brand/star-campo";

/**
 * Coreografía del hero sobre la composición modular aprobada. Una sola
 * línea de tiempo; cada elemento tiene un papel: la bola verde y el
 * semicírculo violeta se buscan, las columnas siempre suben — nacen
 * desde abajo al entrar y salen hacia arriba cediendo al bloque violeta
 * que engancha con Sin Pelos — y la estrella Dani es la marca del
 * cambio: aparece juntándose justo cuando la bola se transforma.
 *
 * 0. Intro (<2s): las columnas suben escalonadas desde abajo (en móvil
 *    ya asoman desde el primer frame), la bola y el semicírculo entran
 *    por los lados, la cápsula cae y el titular sube línea a línea.
 * 1. La bola se acerca al semicírculo.
 * 2. El semicírculo responde cambiando de orientación.
 * 3. La bola se deforma a semicírculo que le hace frente (momento
 *    aprobado: intacto); las mitades de la estrella se juntan sobre el
 *    mapa sí/no (diagonal de la estrella): el símbolo del cambio.
 * 4. Todo sube y cede: la estrella se parte como se juntó, las columnas
 *    suben escalonadas y se llevan la cápsula, el semicírculo y la bola.
 * 5. El bloque violeta sube desde abajo y engancha con Sin Pelos.
 *
 * Sin reduced-motion el marcado por defecto ya es la composición completa.
 */
const N = 72;
const BIG = { cx: 50, cy: 50, r: 44 };

/** Semicírculo con el diámetro a la derecha y el arco mirando a la
 * izquierda: la mitad superior de semiPts girada 90° en sentido
 * antihorario. */
function semiFacingLeftPts(cx: number, cy: number, r: number, n: number): Pt[] {
  return semiPts(cx, cy, r, n).map((p) => ({ x: cx + (p.y - cy), y: cy - (p.x - cx) }));
}

export function ScrollStory() {
  const rootRef = useRef<HTMLElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const gradId = useId().replace(/[:]/g, "");
  const starId = useId().replace(/[:]/g, "");
  const violetGradId = useId().replace(/[:]/g, "");
  const capsGradId = useId().replace(/[:]/g, "");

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

      // Estado previo a la intro: la composición final llega sola en < 2s.
      // En móvil las columnas ya asoman dos tercios desde el primer frame:
      // nunca una pantalla blanca que parezca carga incompleta.
      gsap.set(q("[data-col]"), { yPercent: () => (isMobile() ? 30 : 101) });
      gsap.set(q("[data-circle]"), { x: offLeft, rotation: -40 });
      gsap.set(q("[data-semi]"), { x: offRight, rotation: 28 });
      gsap.set(q("[data-capsule]"), { y: -Math.round(window.innerHeight * 0.5), rotation: 24 });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });
      // La estrella espera su momento: aparece cuando la bola se
      // transforma (es la marca del cambio), no como adorno suspendido.
      gsap.set(q("[data-star-solid]"), { x: () => starSplit(), rotation: 12, opacity: 0 });
      gsap.set(q("[data-star-grad]"), { x: () => -starSplit(), rotation: -12, opacity: 0 });
      gsap.set(q("[data-star-base]"), { opacity: 0 });
      // El mapa de módulos que le limpia el fondo espera con ella.
      gsap.set(q("[data-star-back]"), { scale: 0.72, opacity: 0 });

      // Intro: las columnas suben escalonadas, los círculos entran, el
      // titular y la frase.
      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-col]"), { yPercent: 0, duration: 0.65, stagger: 0.09 }, 0.15);
      intro.to(q("[data-circle]"), { x: 0, rotation: 0, duration: 0.7 }, 0.45);
      intro.to(q("[data-semi]"), { x: 0, rotation: 0, duration: 0.7 }, 0.6);
      intro.to(q("[data-capsule]"), { y: 0, rotation: -7, duration: 0.6 }, 0.75);
      intro.to(
        q("[data-word]"),
        { yPercent: 0, duration: 0.5, stagger: 0.11, ease: "power2.out" },
        0.6,
      );
      intro.to(q("[data-sub]"), { opacity: 1, y: 0, duration: 0.45 }, 1.05);

      // Scrub: el progreso 0 es la composición completa. Fases encadenadas.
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

      // 1. La bola verde se acerca al semicírculo violeta.
      tl.fromTo(
        q("[data-circle]"),
        { x: 0 },
        { x: 64, duration: 0.6, ease: "power1.inOut", immediateRender: false },
        0.3,
      );
      // 2. El semicírculo responde: cambia de orientación y se acerca.
      tl.fromTo(
        q("[data-semi]"),
        { rotation: 0, x: 0 },
        { rotation: -14, x: -28, duration: 0.7, ease: "power1.inOut", immediateRender: false },
        0.9,
      );
      // 3. La bola se deforma a semicírculo que le hace frente — y ahí
      // aparece la estrella: sus mitades se juntan como marca del cambio.
      tl.to(morph, { t: 1, duration: 0.8, onUpdate: applyMorph }, 1.6);
      // La estrella es protagonista: el mapa de módulos llega justo
      // antes que las mitades y la aísla de columnas, círculos y cápsula.
      tl.to(
        q("[data-star-back]"),
        { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
        1.62,
      );
      tl.to(
        q("[data-star-solid], [data-star-grad]"),
        { x: 0, rotation: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        1.7,
      );
      tl.to(q("[data-star-base]"), { opacity: 1, duration: 0.45, ease: "power2.out" }, 1.7);

      // 4. Todo sube y cede: la estrella se parte como entró, las columnas
      // suben escalonadas (su movimiento de siempre) y se llevan la
      // cápsula, el semicírculo y la bola. El titular cede.
      tl.to(q("[data-headline]"), { yPercent: -24, opacity: 0, duration: 0.7 }, 2.5);
      tl.to(q("[data-star-back]"), { opacity: 0, scale: 0.9, duration: 0.4 }, 2.5);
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
      tl.to(q("[data-capsule]"), { y: () => -window.innerHeight * 0.8, duration: 0.9 }, 2.6);
      tl.to(q("[data-semi]"), { y: () => -window.innerHeight * 0.8, duration: 0.9 }, 2.7);
      tl.to(
        q("[data-circle]"),
        { y: () => -window.innerHeight * 0.8, duration: 0.9, ease: "power1.in" },
        2.75,
      );

      // 5. El bloque violeta sube desde abajo y lo cubre todo.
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
        {/* Retícula modular: tres columnas verticales de color, con su
            degradado suave y el grano del sistema. */}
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

          {/* Estrella-brújula sobre el mapa de criterio. Las columnas y
              la bola→semicírculo no se tocan: el mapa cubre el fondo
              detrás de la estrella. */}
          <div className="pointer-events-none absolute top-[10%] left-[50%] z-20 w-[86vw] max-w-[22rem] -translate-x-1/2 md:top-[6%] md:left-[36%] md:w-[min(46vw,38rem)] md:max-w-none">
            <div className="relative aspect-[16/9] w-full">
              <div data-star-back aria-hidden className="absolute inset-0 overflow-hidden">
                <StarCampo className="h-full w-full" />
              </div>
              <svg
                viewBox="-62 -62 124 124"
                className="absolute top-1/2 left-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
                aria-hidden
              >
                <StarGradientDefs id={starId} />
                <DaniStarHalves gradId={starId} solidFill="#F2F2F2" baseFill="#FFFFFF" />
              </svg>
            </div>
          </div>

          {/* La bola: entra, se acerca y se deforma a semicírculo frente al
              violeta (momento aprobado). */}
          <div
            data-circle
            className="absolute top-[6%] left-[-6%] aspect-square w-[40vw] max-w-[220px] md:top-[7%] md:left-[-2%] md:w-[30vw] md:max-w-[400px]"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
              <GreenGradientDefs id={gradId} />
              <path ref={circlePathRef} d={ptsToPath(circle)} fill={`url(#${gradId})`} />
            </svg>
          </div>

          {/* Semicírculo violeta: responde cambiando de orientación. */}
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

          {/* Cápsula en degradado sobre la columna verde. */}
          <div
            data-capsule
            className="absolute top-[5%] left-[80%] w-[11vw] max-w-[60px] md:top-[8%] md:w-[5.5vw] md:max-w-[84px]"
            style={{ transform: "rotate(-7deg)" }}
          >
            <svg viewBox="0 0 40 100" className="h-full w-full" aria-hidden>
              <GreenGradientDefs id={capsGradId} />
              <rect x="4" y="4" width="32" height="92" rx="16" fill={`url(#${capsGradId})`} />
            </svg>
          </div>
        </div>

        {/* Titular protagonista, sobre la zona de papel. */}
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

        {/* El bloque que lo cubre todo: engancha con la sección violeta. */}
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
