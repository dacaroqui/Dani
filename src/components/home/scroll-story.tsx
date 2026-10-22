import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, ptsToPath, semiPts, type Pt } from "@/lib/shape-morph";
import { BRAND } from "@/lib/brand";
import { GreenGradientDefs, ModularGlyph } from "@/components/home/brand/modular";
import { OndasPanel, OndaGlyph } from "@/components/home/brand/ondas";

/**
 * Coreografía del hero (intro al cargar + pin con scrub) sobre la
 * composición modular aprobada: columnas verticales de color, círculo
 * grande en degradado de verde, semicírculo violeta, cápsula y círculo
 * blanco roto. Fases encadenadas, una sola línea de tiempo:
 * 0. Al cargar, una intro breve (<2s): las columnas bajan, los círculos
 *    entran, el titular sube línea a línea.
 * 1. El círculo verde se acerca al semicírculo violeta.
 * 2. El semicírculo responde cambiando de orientación.
 * 3. El círculo, ya en contacto, se deforma a semicírculo que le hace
 *    frente: encuentro de las dos formas.
 * 4. La escena se desplaza: columnas a distinto ritmo, titular cede.
 * 5. Las formas se retiran y la teselación de ondas toma la pantalla,
 *    con las filas desplazándose.
 * 6. El bloque violeta lo cubre todo y engancha con la siguiente sección.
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

      // Estado previo a la intro: la composición final llega sola en < 2s.
      gsap.set(q("[data-col]"), { yPercent: -101 });
      gsap.set(q("[data-circle]"), { x: offLeft, rotation: -40 });
      gsap.set(q("[data-semi]"), { x: offRight, rotation: 28 });
      gsap.set(q("[data-capsule]"), { y: -Math.round(window.innerHeight * 0.5), rotation: 24 });
      gsap.set(q("[data-paper]"), { scale: 0 });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });

      // Intro: columnas, círculos que entran, titular y frase a la vista.
      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-col]"), { yPercent: 0, duration: 0.65, stagger: 0.09 }, 0);
      intro.to(q("[data-circle]"), { x: 0, rotation: 0, duration: 0.7 }, 0.15);
      intro.to(q("[data-semi]"), { x: 0, rotation: 0, duration: 0.7 }, 0.35);
      intro.to(q("[data-capsule]"), { y: 0, rotation: -7, duration: 0.6 }, 0.5);
      intro.to(q("[data-paper]"), { scale: 1, duration: 0.5, ease: "back.out(1.6)" }, 0.65);
      intro.to(
        q("[data-word]"),
        { yPercent: 0, duration: 0.5, stagger: 0.11, ease: "power2.out" },
        0.35,
      );
      intro.to(q("[data-sub]"), { opacity: 1, y: 0, duration: 0.45 }, 0.85);

      // Scrub: el progreso 0 es la composición completa. Fases encadenadas.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.9 : 3.7))}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      // La invitación desaparece porque el usuario empieza a bajar.
      tl.fromTo(
        q("[data-hint]"),
        { opacity: 1 },
        { opacity: 0, duration: 0.25, immediateRender: false },
        0,
      );

      // 1. El círculo verde se acerca al semicírculo violeta.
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
      // 3. El círculo se deforma a semicírculo que le hace frente.
      tl.to(morph, { t: 1, duration: 0.8, onUpdate: applyMorph }, 1.6);

      // 4. Deriva lateral: las columnas a su ritmo, el titular cede.
      tl.to(q("[data-headline]"), { xPercent: -6, duration: 0.7, ease: "power1.inOut" }, 2.4);
      tl.to(
        q("[data-circle], [data-semi]"),
        { x: "+=56", duration: 0.7, ease: "power1.inOut" },
        2.4,
      );
      tl.fromTo(
        q("[data-col='0']"),
        { yPercent: 0 },
        { yPercent: -7, duration: 0.7, immediateRender: false },
        2.4,
      );
      tl.fromTo(
        q("[data-col='1']"),
        { yPercent: 0 },
        { yPercent: -12, duration: 0.7, immediateRender: false },
        2.4,
      );
      tl.fromTo(
        q("[data-col='2']"),
        { yPercent: 0 },
        { yPercent: -17, duration: 0.7, immediateRender: false },
        2.4,
      );
      tl.fromTo(
        q("[data-capsule]"),
        { y: 0 },
        { y: -36, duration: 0.7, immediateRender: false },
        2.4,
      );
      tl.fromTo(
        q("[data-paper]"),
        { y: 0 },
        { y: -24, duration: 0.7, immediateRender: false },
        2.4,
      );

      // 5. Las formas se retiran; la teselación de ondas toma la pantalla.
      tl.to(
        q("[data-circle], [data-semi], [data-capsule], [data-paper]"),
        { scale: 0.35, opacity: 0, duration: 0.7, ease: "power1.in" },
        3.2,
      );
      tl.to(q("[data-headline]"), { yPercent: -28, opacity: 0, duration: 0.6 }, 3.3);
      tl.fromTo(
        q("[data-ondas]"),
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.3)", immediateRender: false },
        4.1,
      );
      tl.fromTo(
        q("[data-ondas] [data-onda-idle]"),
        { x: 0 },
        {
          x: (i) => (i % 2 === 0 ? 26 : -26),
          duration: 0.7,
          ease: "power1.inOut",
          immediateRender: false,
        },
        4.35,
      );

      // 6. Pum: el bloque violeta llena la pantalla.
      tl.fromTo(
        q("[data-bloque]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power2.inOut",
          immediateRender: false,
        },
        5.1,
      );
      tl.to({}, { duration: 0.25 }, 6.05);

      return () => {
        intro.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [circle, semiLeft]);

  return (
    <section ref={rootRef} aria-label="Moldear Interacciones Conscientes">
      <div className="relative h-svh overflow-hidden bg-brand-paper">
        {/* Retícula modular: tres columnas verticales de color. */}
        <div aria-hidden className="absolute inset-0">
          <div
            data-col="0"
            className="absolute inset-y-0 left-[60%] w-[15%] bg-brand-lavender md:left-[56%] md:w-[17%]"
          />
          <div
            data-col="1"
            className="absolute inset-y-0 left-[75%] w-[10%] bg-brand-mint md:left-[73%] md:w-[11%]"
          />
          <div
            data-col="2"
            className="absolute inset-y-0 left-[85%] w-[15%] bg-brand-green md:left-[84%] md:w-[16%]"
          />
        </div>

        {/* Círculo grande en degradado: entra, se acerca y se deforma a
            semicírculo frente al violeta. */}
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
            <path d="M 50 6 A 44 44 0 0 1 50 94 Z" fill={BRAND.violet} />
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

        {/* Círculo blanco roto sobre las columnas. */}
        <div
          data-paper
          className="absolute top-[44%] left-[72%] aspect-square w-[20vw] max-w-[110px] md:top-[52%] md:left-[76%] md:w-[12vw] md:max-w-[170px]"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <circle cx="50" cy="50" r="48" fill={BRAND.paper} />
          </svg>
        </div>

        {/* Invitación visible solo antes del primer empujón. */}
        <div
          data-hint
          className="absolute inset-x-0 top-[46%] z-10 flex flex-col items-center gap-3 text-brand-violet motion-reduce:hidden"
        >
          <OndaGlyph className="h-8 w-11" />
          <p className="text-xs font-semibold tracking-[0.28em] uppercase">Desliza</p>
        </div>

        {/* Titular protagonista, sobre la zona de papel. */}
        <div
          data-headline
          className="absolute inset-x-5 bottom-[6%] z-10 md:left-[6%] md:max-w-[52%]"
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

        {/* Teselación de ondas: toma la pantalla al final de la historia. */}
        <div
          data-ondas
          aria-hidden
          className="absolute inset-x-0 top-[30%] bottom-[18%] z-10 opacity-0"
        >
          <OndasPanel rows={8} animate={false} className="h-full w-full" />
        </div>

        {/* El bloque que lo cubre todo: engancha con la sección violeta. */}
        <div
          data-bloque
          aria-hidden
          className="grain absolute inset-0 z-20 bg-brand-violet"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          <div className="flex h-full items-center justify-center">
            <ModularGlyph className="h-20 w-20 md:h-28 md:w-28" />
          </div>
        </div>
      </div>
    </section>
  );
}
