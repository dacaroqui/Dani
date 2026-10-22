import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { circlePts, morphPts, ptsToPath, starPts } from "@/lib/shape-morph";
import { GreenGradientDefs, ModularScene } from "@/components/home/brand/modular";
import { DANI_STAR_GRAD_D, DANI_STAR_SOLID_D } from "@/components/home/brand/dani-star";
import { cn } from "@/lib/utils";

/**
 * Banda de transición de color entre líneas: la composición modular pasa
 * suavemente de la familia verde a la violeta (o al revés) porque el
 * usuario baja la página — dos escenas completas que se funden con scrub,
 * con degradado + grano (lo aporta `.grain` aquí).
 *
 * El actor es la bola verde persistente, y su metamorfosis es la del
 * sistema: se convierte en la estrella Dani partida (dos mitades planas,
 * violeta sólido + degradado verde con grano, sin contornos) y continúa
 * hasta la banda destino, donde se funde con el círculo grande. En la
 * banda de vuelta (violeta→verde) las mitades de la estrella entran
 * separadas y se juntan: la misma idea de deformación, un solo símbolo.
 *
 * Sin movimiento (reduced-motion) el estado final ya está pintado: la
 * escena destino completa y el actor oculto.
 */

const N = 72;
const R = 44;

export function ShiftBand({
  to,
  from,
  actor = "none",
  className,
}: {
  /** Familia de color de destino: hacia violetas (→IMV) o hacia verdes (IMV→Inglés). */
  to: "violets" | "greens";
  /** Familia de origen. Por defecto la opuesta a `to`; IMV la fija en
   * "violets" porque ahora sigue a Sin Pelos (violeta): el momento lo da
   * la metamorfosis bola→estrella, no un cruce de color. */
  from?: "violets" | "greens" | undefined;
  /** "ball-star": la bola se transforma en la estrella y sigue a la banda;
   * "join": las mitades de la estrella se juntan al cruzar de línea. */
  actor?: "ball-star" | "join" | "none";
  className?: string | undefined;
}) {
  const fromFam = from ?? (to === "violets" ? "greens" : "violets");
  const ref = useRef<HTMLDivElement>(null);
  const actorPathRef = useRef<SVGPathElement>(null);
  const gradId = useId().replace(/[:]/g, "");

  const circle = useMemo(() => circlePts(0, 0, R, N), []);
  // La cintura del objetivo (w=6) iguala la concavidad profunda de la
  // estrella nueva para que el morph aterrice sin salto en las mitades.
  const star = useMemo(() => starPts(0, 0, 46, 36, 6, N), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);

      // Estados iniciales solo si hay movimiento: la escena destino nace
      // oculta y el actor abajo; el fundido lo empuja el scroll.
      gsap.set(q("[data-shift-to]"), { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 100%", end: "top -15%", scrub: 0.6 },
      });

      if (actor === "ball-star") {
        gsap.set(q("[data-actor]"), {
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: () => el.clientHeight * 0.62,
          scale: 0.55,
        });
        gsap.set(q("[data-actor-halves]"), { opacity: 0 });
        gsap.set(q("[data-half-solid]"), { x: -7 });
        gsap.set(q("[data-half-grad]"), { x: 7 });

        const morphState = { star: 0 };
        const applyMorph = () => {
          actorPathRef.current?.setAttribute(
            "d",
            ptsToPath(morphPts(circle, star, morphState.star)),
          );
        };

        // La bola sube por el centro mientras la banda entra en pantalla.
        tl.to(q("[data-actor]"), { y: 0, scale: 1, duration: 0.22, ease: "power1.out" }, 0);
        // Se transforma en la estrella (plana, sin contornos).
        tl.to(morphState, { star: 1, duration: 0.16, onUpdate: applyMorph }, 0.26);
        tl.to(q("[data-actor]"), { rotation: 12, duration: 0.16, ease: "power1.inOut" }, 0.26);
        // La estrella se revela en sus dos mitades, que se juntan.
        tl.to(q("[data-actor-halves]"), { opacity: 1, duration: 0.08 }, 0.44);
        tl.to(q("[data-actor-morph]"), { opacity: 0, duration: 0.08 }, 0.44);
        tl.to(q("[data-half-solid], [data-half-grad]"), { x: 0, duration: 0.1 }, 0.46);
        // Continúa a la banda violeta: viaja a la izquierda y se funde con
        // el círculo grande que aparece.
        tl.to(
          q("[data-actor]"),
          {
            x: () => -(el.clientWidth * 0.4),
            y: () => -(el.clientHeight * 0.28),
            scale: 2.3,
            rotation: 0,
            duration: 0.26,
            ease: "power1.inOut",
          },
          0.64,
        );
        tl.to(q("[data-actor]"), { opacity: 0, duration: 0.1 }, 0.9);
        // El color cruza: la familia destino cubre la de origen.
        tl.to(q("[data-shift-to]"), { opacity: 1, duration: 0.45, ease: "power1.inOut" }, 0.5);
      } else if (actor === "join") {
        gsap.set(q("[data-actor]"), {
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 0.9,
        });
        gsap.set(q("[data-half-solid]"), { x: -34 });
        gsap.set(q("[data-half-grad]"), { x: 34 });

        // Las mitades se juntan mientras el color cruza a verde.
        tl.to(
          q("[data-half-solid], [data-half-grad]"),
          { x: 0, duration: 0.3, ease: "power1.inOut" },
          0.25,
        );
        tl.to(
          q("[data-actor]"),
          { rotation: 10, scale: 1, duration: 0.3, ease: "power1.inOut" },
          0.25,
        );
        tl.to(q("[data-actor]"), { rotation: 0, duration: 0.2 }, 0.6);
        tl.to(q("[data-actor]"), { opacity: 0, duration: 0.12 }, 0.8);
        tl.to(q("[data-shift-to]"), { opacity: 1, duration: 1, ease: "power1.inOut" }, 0);
      } else {
        tl.to(q("[data-shift-to]"), { opacity: 1, duration: 1, ease: "power1.inOut" }, 0);
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, [circle, star, actor]);

  return (
    <div ref={ref} className={cn("grain relative overflow-hidden", className)} aria-hidden>
      {/* Familia de origen: conecta con la sección anterior. */}
      <ModularScene palette={fromFam} animate={false} className="absolute inset-0 h-full w-full" />
      {/* Familia destino: se funde con el scroll (visible por defecto). */}
      <div data-shift-to className="absolute inset-0">
        <ModularScene palette={to} animate={false} className="h-full w-full" />
      </div>

      {actor !== "none" ? (
        <div data-actor className="absolute top-1/2 left-1/2 aspect-square w-36 opacity-0 md:w-52">
          <svg viewBox="-60 -60 120 120" className="h-full w-full">
            <GreenGradientDefs id={gradId} />
            {actor === "ball-star" ? (
              <path
                ref={actorPathRef}
                data-actor-morph
                d={ptsToPath(circle)}
                fill={`url(#${gradId})`}
              />
            ) : null}
            <g data-actor-halves={actor === "ball-star" ? "" : undefined}>
              <path
                data-half-solid
                d={DANI_STAR_SOLID_D}
                fill="#60568B"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
              <path
                data-half-grad
                d={DANI_STAR_GRAD_D}
                fill={`url(#${gradId})`}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            </g>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
