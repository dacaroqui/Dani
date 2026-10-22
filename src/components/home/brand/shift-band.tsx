import { useEffect, useId, useMemo, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { FAMILY } from "@/lib/brand";
import { circlePts, morphPts, polyPts, ptsToPath } from "@/lib/shape-morph";
import { GreenGradientDefs, ModularScene } from "@/components/home/brand/modular";
import { cn } from "@/lib/utils";

/**
 * Banda de transición de color entre líneas: la composición modular pasa
 * suavemente de la familia verde a la violeta (o al revés) porque el
 * usuario baja la página — dos escenas completas que se funden con scrub,
 * con degradado + grano (lo aporta `.grain` aquí).
 *
 * Con `polyhedron` la banda cuenta además la deformación: la bola verde
 * persistente sube por el centro, se pliega en un poliedro facetado plano
 * (caras en degradado de verde) y luego se despliega para convertirse en
 * el círculo grande de la banda violeta. Una sola instancia, con papel
 * narrativo: nada desaparece ni reaparece.
 *
 * Sin movimiento (reduced-motion) el estado final ya está pintado: la
 * escena destino completa y el actor oculto.
 */

const N = 72;
const R = 44;
const SIDES = 7;
const TAU = Math.PI * 2;

function vertex(k: number) {
  const a = -Math.PI / 2 + (k / SIDES) * TAU;
  return { x: R * Math.cos(a), y: R * Math.sin(a) };
}

export function ShiftBand({
  to,
  polyhedron = false,
  className,
}: {
  /** Familia de color de destino: hacia violetas (EN→IMV) o hacia verdes (IMV→Cómo Trabajo). */
  to: "violets" | "greens";
  /** La bola verde se pliega en poliedro y se despliega en la banda (transición IMV). */
  polyhedron?: boolean;
  className?: string | undefined;
}) {
  const from = to === "violets" ? "greens" : "violets";
  const ref = useRef<HTMLDivElement>(null);
  const actorPathRef = useRef<SVGPathElement>(null);
  const gradId = useId().replace(/[:]/g, "");

  const circle = useMemo(() => circlePts(0, 0, R, N), []);
  const poly = useMemo(() => polyPts(0, 0, R, SIDES, N), []);
  const facets = useMemo(
    () =>
      Array.from({ length: SIDES }, (_, k) => {
        const a = vertex(k);
        const b = vertex(k + 1);
        return `M 0 0 L ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)} Z`;
      }),
    [],
  );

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
      if (polyhedron) {
        gsap.set(q("[data-actor]"), {
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: () => el.clientHeight * 0.62,
          scale: 0.55,
        });
        gsap.set(q("[data-facets]"), { opacity: 0 });
      }

      const morphState = { fold: 0, unfold: 0 };
      const applyMorph = () => {
        const folded = morphPts(circle, poly, morphState.fold);
        const pts = morphPts(folded, circle, morphState.unfold);
        actorPathRef.current?.setAttribute("d", ptsToPath(pts));
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 100%", end: "top -15%", scrub: 0.6 },
      });

      if (polyhedron) {
        // La bola sube por el centro mientras la banda entra en pantalla.
        tl.to(q("[data-actor]"), { y: 0, scale: 1, duration: 0.22, ease: "power1.out" }, 0);
        // Se pliega en poliedro: facetas planas en degradado de verde, con la
        // banda ya bien visible (el pliegue se sostiene un tramo de scroll).
        tl.to(morphState, { fold: 1, duration: 0.16, onUpdate: applyMorph }, 0.26);
        tl.to(q("[data-actor]"), { rotation: 24, duration: 0.16, ease: "power1.inOut" }, 0.26);
        tl.to(q("[data-facets]"), { opacity: 1, duration: 0.1 }, 0.34);
        // Se despliega: vuelve a bola, viaja a la izquierda y se funde con
        // el círculo grande de la banda violeta que aparece.
        tl.to(morphState, { unfold: 1, duration: 0.14, onUpdate: applyMorph }, 0.55);
        tl.to(q("[data-facets]"), { opacity: 0, duration: 0.08 }, 0.56);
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
          0.66,
        );
        tl.to(q("[data-actor]"), { opacity: 0, duration: 0.1 }, 0.9);
      }
      // El color cruza: la familia destino cubre la de origen.
      tl.to(
        q("[data-shift-to]"),
        { opacity: 1, duration: polyhedron ? 0.45 : 1, ease: "power1.inOut" },
        polyhedron ? 0.5 : 0,
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, [circle, poly, polyhedron]);

  return (
    <div ref={ref} className={cn("grain relative overflow-hidden", className)} aria-hidden>
      {/* Familia de origen: conecta con la sección anterior. */}
      <ModularScene palette={from} animate={false} className="absolute inset-0 h-full w-full" />
      {/* Familia destino: se funde con el scroll (visible por defecto). */}
      <div data-shift-to className="absolute inset-0">
        <ModularScene palette={to} animate={false} className="h-full w-full" />
      </div>

      {polyhedron ? (
        <div data-actor className="absolute top-1/2 left-1/2 aspect-square w-36 opacity-0 md:w-52">
          <svg viewBox="-60 -60 120 120" className="h-full w-full">
            <GreenGradientDefs id={gradId} />
            <path ref={actorPathRef} d={ptsToPath(circle)} fill={`url(#${gradId})`} />
            <g data-facets opacity={0}>
              {facets.map((d, k) => (
                <path
                  key={d}
                  d={d}
                  fill={k % 2 === 0 ? FAMILY.mint.base : FAMILY.green.deepest}
                  fillOpacity={k % 2 === 0 ? 0.72 : 0.55}
                  stroke={FAMILY.green.deepest}
                  strokeOpacity={0.8}
                  strokeWidth={1.2}
                />
              ))}
            </g>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
