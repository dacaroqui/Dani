import { useEffect, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, polyPts, ptsToPath, semiPts, type Pt } from "@/lib/shape-morph";
import { Modulo } from "@/components/home/modulo";
import { tonosMenta, tonosVerde, tonosVioleta } from "@/components/home/tonos";

/**
 * Coreografía del hero (intro al cargar + pin con scrub). Fases encadenadas:
 * cada una empieza cuando termina la anterior, en una sola línea de tiempo.
 * 0. Al cargar, una intro breve (<2s) deja la composición completa a la vista.
 * 1. El círculo se acerca al poliedro.
 * 2. El poliedro responde: se pliega y cambia de dirección.
 * 3. El círculo, ya en contacto, se deforma (círculo a semicírculo).
 * 4. Todo se desplaza lateralmente, cediendo espacio al poliedro.
 * 5. El poliedro se pliega del todo y el semicírculo se pliega con él:
 *    triángulo facetado.
 * 6. Las figuras se comprimen en una tira de teselado.
 * 7. Un bloque violeta lo cubre todo y engancha con la siguiente sección.
 * Sin reduced-motion el marcado por defecto ya es la composición completa.
 */

const N = 72;
const CIRCLE = { cx: 50, cy: 47, r: 44 };
const SEMI = { cx: 50, cy: 50, r: 44 };
const TRI = { cx: 50, cy: 47, r: 46 };

export function ScrollStory() {
  const rootRef = useRef<HTMLElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);

  const circle = useMemo(() => circlePts(CIRCLE.cx, CIRCLE.cy, CIRCLE.r, N), []);
  const semi = useMemo(() => semiPts(SEMI.cx, SEMI.cy, SEMI.r, N), []);
  const tri = useMemo(() => polyPts(TRI.cx, TRI.cy, TRI.r, 3, N), []);
  const facets = useMemo(() => {
    const verts = polyPts(TRI.cx, TRI.cy, TRI.r, 3, 3) as Pt[];
    const centroid = {
      x: verts.reduce((s, v) => s + v.x, 0) / verts.length,
      y: verts.reduce((s, v) => s + v.y, 0) / verts.length,
    };
    const fills = ["#D0F2AE", "#2E294E", "#F2F2F2"];
    return verts.map((v, i) => {
      const next = verts[(i + 1) % verts.length] as Pt;
      return {
        points: `${centroid.x},${centroid.y} ${v.x},${v.y} ${next.x},${next.y}`,
        fill: fills[i % fills.length],
        opacity: i === 1 ? 0.55 : i === 2 ? 0.3 : 0.95,
      };
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const morph = { t: 0 };
      const applyMorph = () => {
        const pts =
          morph.t <= 1 ? morphPts(circle, semi, morph.t) : morphPts(semi, tri, morph.t - 1);
        circlePathRef.current?.setAttribute("d", ptsToPath(pts));
      };

      const offLeft = () => -Math.round(window.innerWidth * 0.75);
      const offRight = () => Math.round(window.innerWidth * 0.75);

      // Estado previo a la intro: la composición final llega sola en < 2s.
      gsap.set(q("[data-circle]"), { x: offLeft, rotation: -50 });
      gsap.set(q("[data-hepta]"), { x: offRight, rotation: 35 });
      gsap.set(q("[data-word]"), { yPercent: 115 });
      gsap.set(q("[data-sub]"), { opacity: 0, y: 24 });

      // Intro al cargar: titular y frase visibles en el primer viewport.
      const intro = gsap.timeline({ defaults: { ease: "power1.out" } });
      intro.to(q("[data-circle]"), { x: 0, rotation: 0, duration: 0.7 }, 0);
      intro.to(q("[data-hepta]"), { x: 0, rotation: 0, duration: 0.7 }, 0.3);
      intro.to(
        q("[data-word]"),
        { yPercent: 0, duration: 0.5, stagger: 0.11, ease: "power2.out" },
        0.35,
      );
      intro.to(q("[data-sub]"), { opacity: 1, y: 0, duration: 0.45 }, 0.85);

      // Scrub: el progreso 0 es la composición completa. Los tweens declaran
      // su inicio y no renderizan hasta que el usuario baja, para no pelear
      // con la intro.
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

      // Fases encadenadas: cada una empieza cuando termina la anterior.
      // 1. El círculo se acerca al poliedro.
      tl.fromTo(
        q("[data-circle]"),
        { x: 0 },
        { x: 55, duration: 0.6, ease: "power1.inOut", immediateRender: false },
        0.3,
      );
      // 2. El poliedro responde: se pliega y cambia de dirección.
      tl.fromTo(
        q("[data-hepta-inner]"),
        { rotationY: 0 },
        { rotationY: 48, duration: 0.7, ease: "power1.inOut", immediateRender: false },
        0.9,
      );
      tl.fromTo(
        q("[data-hepta]"),
        { rotation: 0, x: 0 },
        { rotation: 22, x: 40, duration: 0.7, ease: "power1.inOut", immediateRender: false },
        0.9,
      );
      // 3. El círculo, ya en contacto, se deforma a semicírculo.
      tl.to(morph, { t: 1, duration: 0.8, onUpdate: applyMorph }, 1.6);

      // 4. Desplazamiento lateral: el conjunto cede espacio al poliedro.
      tl.to(q("[data-headline]"), { xPercent: -6, duration: 0.7, ease: "power1.inOut" }, 2.4);
      tl.to(
        q("[data-circle], [data-hepta]"),
        { x: "+=60", duration: 0.7, ease: "power1.inOut" },
        2.4,
      );

      // 5. El poliedro se pliega del todo y el semicírculo se pliega con él:
      // triángulo facetado.
      tl.to(q("[data-hepta-inner]"), { rotationY: 70, duration: 0.6, ease: "power1.inOut" }, 3.1);
      tl.to(morph, { t: 2, duration: 0.9, onUpdate: applyMorph }, 3.7);
      tl.fromTo(
        q("[data-facets]"),
        { opacity: 0 },
        { opacity: 1, duration: 0.4, immediateRender: false },
        4.3,
      );

      // 6. Las figuras se comprimen y reaparecen como teselado.
      tl.to(
        q("[data-circle], [data-hepta]"),
        { scale: 0.16, y: 130, opacity: 0, duration: 0.8, ease: "power1.in" },
        4.9,
      );
      tl.to(q("[data-headline]"), { yPercent: -28, opacity: 0, duration: 0.6 }, 5.0);
      tl.fromTo(
        q("[data-tira]"),
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.4)", immediateRender: false },
        5.8,
      );

      // 7. Pum: el bloque de color llena la pantalla.
      tl.fromTo(
        q("[data-bloque]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power2.inOut",
          immediateRender: false,
        },
        6.4,
      );
      tl.to({}, { duration: 0.25 }, 7.35);

      return () => {
        intro.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [circle, semi, tri]);

  return (
    <section ref={rootRef} aria-label="Moldear Interacciones Conscientes">
      <div className="relative h-svh overflow-hidden bg-brand-paper">
        {/* Círculo que se deforma: círculo, semicírculo, triángulo pliegue. */}
        <div
          data-circle
          className="absolute top-[8%] left-[5%] aspect-square w-[40vw] max-w-[430px] md:top-[12%] md:left-[9%] md:w-[31vw]"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <path ref={circlePathRef} d={ptsToPath(circle)} fill="#347355" />
            <g data-facets opacity={0}>
              {facets.map((f) => (
                <polygon key={f.points} points={f.points} fill={f.fill} opacity={f.opacity} />
              ))}
            </g>
          </svg>
        </div>

        {/* Módulo angular violeta: entra, empuja y se pliega. */}
        <div
          data-hepta
          className="absolute top-[13%] left-[46%] aspect-square w-[36vw] max-w-[400px] md:top-[18%] md:left-[44%] md:w-[27vw]"
          style={{ perspective: "900px" }}
        >
          <div data-hepta-inner className="h-full w-full" style={{ transformStyle: "preserve-3d" }}>
            <Modulo behavior="pliegue" tones={tonosVioleta} className="h-full w-full" />
          </div>
        </div>

        {/* Invitación visible solo antes del primer empujón. */}
        <div
          data-hint
          className="absolute inset-x-0 top-[46%] z-10 flex flex-col items-center gap-3 text-brand-violet motion-reduce:hidden"
        >
          <Modulo behavior="curva" tones={tonosVerde} className="h-10 w-10" />
          <p className="text-xs font-semibold tracking-[0.28em] uppercase">Desliza</p>
        </div>

        {/* Titular protagonista. */}
        <div
          data-headline
          className="absolute inset-x-5 bottom-[8%] z-10 md:left-[6%] md:max-w-[62%]"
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

        {/* Teselado: las figuras comprimidas reaparecen como tira. */}
        <div
          data-tira
          aria-hidden
          className="absolute inset-x-0 top-[44%] z-10 flex justify-center gap-3 opacity-0 md:gap-5"
        >
          {Array.from({ length: 7 }, (_, i) => (
            <Modulo
              key={i}
              behavior={i % 2 === 0 ? "curva" : "pliegue"}
              tones={i % 2 === 0 ? tonosVerde : tonosVioleta}
              className="h-10 w-10 md:h-16 md:w-16"
            />
          ))}
        </div>

        {/* El bloque que lo cubre todo: engancha con la sección violeta. */}
        <div
          data-bloque
          aria-hidden
          className="grain absolute inset-0 z-20 bg-brand-violet"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          <div className="flex h-full items-center justify-center">
            <Modulo behavior="curva" tones={tonosMenta} className="h-16 w-16 md:h-24 md:w-24" />
          </div>
        </div>
      </div>
    </section>
  );
}
