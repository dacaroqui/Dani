import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, ondaTilePts, ptsToPath, semiPts, type Pt } from "@/lib/shape-morph";
import { FAMILY } from "@/lib/brand";
import { GreenGradientDefs } from "@/components/home/brand/modular";
import { OndasPanel } from "@/components/home/brand/ondas";

/**
 * Coreografía del hero sobre la composición modular aprobada. Una sola
 * línea de tiempo; cada elemento tiene un papel y la bola verde es
 * persistente: nada aparece sin transformarse desde lo anterior.
 *
 * 0. Intro al cargar (<2s): las columnas bajan escalonadas, la bola verde
 *    y el semicírculo violeta entran por los lados, la cápsula cae sobre
 *    la columna verde y el titular sube línea a línea.
 * 1. La bola se acerca al semicírculo violeta.
 * 2. El semicírculo responde cambiando de orientación.
 * 3. La bola se deforma a semicírculo que le hace frente (momento que le
 *    gusta al cliente: intacto).
 * 4. Las columnas suben escalonadas y se llevan el semicírculo y la
 *    cápsula; al subir revelan la teselación de ondas a sangre — el
 *    teselado nace de las columnas, no se superpone. La bola-semicírculo
 *    viaja al centro y se deforma otra vez: se convierte en una tesela de
 *    onda y se disuelve en la retícula (pasa a ser un módulo de la banda).
 * 5. La teselación respira: las filas se desplazan.
 * 6. El bloque violeta sube desde abajo y engancha con Sin Pelos.
 *
 * Sin reduced-motion el marcado por defecto ya es la composición completa.
 */

const N = 72;
const BIG = { cx: 50, cy: 50, r: 44 };
const TILE = { w: 76, h: 58, drift: 10, amp: 5 };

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
  const violetGradId = useId().replace(/[:]/g, "");
  const capsGradId = useId().replace(/[:]/g, "");

  const circle = useMemo(() => circlePts(BIG.cx, BIG.cy, BIG.r, N), []);
  const semiLeft = useMemo(() => semiFacingLeftPts(BIG.cx, BIG.cy, BIG.r, N), []);
  const tile = useMemo(
    () => ondaTilePts(BIG.cx, BIG.cy + 4, TILE.w, TILE.h, TILE.drift, TILE.amp, N),
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const morph = { t: 0, tile: 0 };
      const applyMorph = () => {
        const semi = morphPts(circle, semiLeft, morph.t);
        circlePathRef.current?.setAttribute("d", ptsToPath(morphPts(semi, tile, morph.tile)));
      };

      const offLeft = () => -Math.round(window.innerWidth * 0.8);
      const offRight = () => Math.round(window.innerWidth * 0.8);

      // Estado previo a la intro: la composición final llega sola en < 2s.
      gsap.set(q("[data-col]"), { yPercent: -101 });
      gsap.set(q("[data-circle]"), { x: offLeft, rotation: -40 });
      gsap.set(q("[data-semi]"), { x: offRight, rotation: 28 });
      gsap.set(q("[data-capsule]"), { y: -Math.round(window.innerHeight * 0.5), rotation: 24 });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });

      // Intro: columnas, círculos que entran, titular y frase a la vista.
      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-col]"), { yPercent: 0, duration: 0.65, stagger: 0.09 }, 0);
      intro.to(q("[data-circle]"), { x: 0, rotation: 0, duration: 0.7 }, 0.15);
      intro.to(q("[data-semi]"), { x: 0, rotation: 0, duration: 0.7 }, 0.35);
      intro.to(q("[data-capsule]"), { y: 0, rotation: -7, duration: 0.6 }, 0.5);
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
      // 3. La bola se deforma a semicírculo que le hace frente.
      tl.to(morph, { t: 1, duration: 0.8, onUpdate: applyMorph }, 1.6);

      // 4. Las columnas suben escalonadas (su movimiento de siempre) y al
      // subir revelan la teselación a sangre que estaba debajo. La bola
      // viaja al centro y se convierte en tesela: es un módulo más de la
      // banda. El titular cede.
      tl.to(q("[data-headline]"), { yPercent: -24, opacity: 0, duration: 0.7 }, 2.5);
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
        {
          x: () => window.innerWidth * 0.2,
          y: () => window.innerHeight * 0.4,
          duration: 0.8,
          ease: "power1.inOut",
        },
        2.6,
      );
      tl.to(morph, { tile: 1, duration: 0.8, onUpdate: applyMorph }, 2.75);
      // La teselación se revela bajo las columnas que suben (nunca encima).
      tl.to(q("[data-ondas]"), { opacity: 1, duration: 0.8, ease: "power1.inOut" }, 2.6);
      // Se disuelve en la retícula: no desaparece, pasa a ser de la banda.
      tl.to(q("[data-circle]"), { opacity: 0, duration: 0.3 }, 3.55);

      // 5. La teselación respira: las filas se desplazan en alterno.
      tl.fromTo(
        q("[data-ondas] [data-onda-idle]"),
        { x: 0 },
        {
          x: (i) => (i % 2 === 0 ? 26 : -26),
          duration: 0.7,
          ease: "power1.inOut",
          immediateRender: false,
        },
        3.5,
      );

      // 6. El bloque violeta sube desde abajo y lo cubre todo.
      tl.fromTo(
        q("[data-bloque]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power2.inOut",
          immediateRender: false,
        },
        4.3,
      );
      tl.to({}, { duration: 0.25 }, 5.35);

      return () => {
        intro.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [circle, semiLeft, tile]);

  return (
    <section ref={rootRef} aria-label="Moldear Interacciones Conscientes">
      <div className="grain relative h-svh overflow-hidden bg-brand-paper">
        {/* Teselación de ondas a sangre: nace revelada cuando las columnas
            suben; nunca se superpone a ellas. Oculta hasta la fase 4. */}
        <div data-ondas aria-hidden className="absolute inset-0 opacity-0">
          <OndasPanel rows={16} animate={false} className="h-full w-full" />
        </div>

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

          {/* La bola: entra, se acerca, se deforma a semicírculo y luego a
              tesela de la banda. Un solo elemento persistente. */}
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
