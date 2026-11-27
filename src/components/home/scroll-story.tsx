import { useId, useMemo } from "react";
import { circlePts, ptsToPath } from "@/lib/shape-morph";
import { GreenGradientDefs } from "@/components/home/brand/modular";
import { DaniStarHalves } from "@/components/home/brand/dani-star";

/**
 * Hero estático: columnas, bola verde y la estrella morada, sin borde
 * blanco. Sin animaciones de entrada ni coreografía ligada al scroll
 * (pedido de Dani): la página avanza directo a la siguiente sección.
 */
const N = 72;
const BIG = { cx: 50, cy: 50, r: 44 };

export function ScrollStory() {
  const gradId = useId().replace(/[:]/g, "");
  const starId = useId().replace(/[:]/g, "");

  const circle = useMemo(() => circlePts(BIG.cx, BIG.cy, BIG.r, N), []);

  return (
    <section aria-label="Moldear Interacciones Conscientes">
      <div className="grain relative h-svh overflow-hidden bg-brand-paper">
        <div aria-hidden className="absolute inset-0 z-10">
          <div
            data-col="0"
            data-mesh-surface="lavender"
            className="surface-lavender absolute inset-y-0 left-[60%] w-[15%] md:left-[56%] md:w-[17%]"
          />
          <div
            data-col="1"
            data-mesh-surface="mint"
            className="surface-mint absolute inset-y-0 left-[75%] w-[10%] md:left-[73%] md:w-[11%]"
          />
          <div
            data-col="2"
            data-mesh-surface="green"
            className="surface-green absolute inset-y-0 left-[85%] w-[15%] md:left-[84%] md:w-[16%]"
          />

          <div className="pointer-events-none absolute top-[13%] left-[56%] z-20 w-[26vw] md:top-[8%] md:left-[36%] md:w-[9vw] md:max-w-[120px]">
            <svg viewBox="-50 -50 100 100" className="h-full w-full overflow-visible" aria-hidden>
              <linearGradient
                id={starId}
                x1="-46"
                y1="46"
                x2="40"
                y2="-28"
                gradientUnits="userSpaceOnUse"
              >
                {/* Toda morada, como la estrella del logo (pedido de David). */}
                <stop offset="0" stopColor="#4A4170" />
                <stop offset="1" stopColor="#9084DA" />
              </linearGradient>
              <DaniStarHalves gradId={starId} solidFill="#60568B" />
            </svg>
          </div>

          <div
            data-circle
            data-mesh-surface="green"
            className="absolute top-[6%] left-[-6%] aspect-square w-[40vw] max-w-[220px] md:top-[7%] md:left-[-2%] md:w-[30vw] md:max-w-[400px]"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
              <GreenGradientDefs id={gradId} />
              <path d={ptsToPath(circle)} fill={`url(#${gradId})`} />
            </svg>
          </div>
        </div>

        <div
          data-headline
          className="absolute inset-x-5 bottom-[6%] z-[32] md:left-[6%] md:max-w-[52%]"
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
      </div>
    </section>
  );
}
