import { useEffect, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { ModularScene } from "@/components/home/brand/modular";
import { GeometricMesh } from "@/components/site/geometric-mesh";
import { cn } from "@/lib/utils";

/**
 * Banda de transición entre líneas: las composiciones modulares (columnas
 * + círculos/semicírculos) se funden de una familia a la otra. Sin
 * cápsula suelta ni estrella teselada ni estrella encima de la banda.
 */

export function ShiftBand({
  to,
  from,
  className,
}: {
  to: "violets" | "greens";
  from?: "violets" | "greens" | undefined;
  /** Conservado por compatibilidad; el actor bola/estrella ya no se pinta. */
  actor?: "ball-star" | "join" | "none";
  className?: string | undefined;
}) {
  const fromFam = from ?? (to === "violets" ? "greens" : "violets");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      gsap.set(q("[data-shift-to]"), { opacity: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 100%", end: "top -15%", scrub: 0.6 },
      });
      tl.to(q("[data-shift-to]"), { opacity: 1, duration: 1, ease: "power1.inOut" }, 0);
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={cn("grain relative overflow-hidden", className)} aria-hidden>
      <ModularScene palette={fromFam} animate={false} className="absolute inset-0 h-full w-full" />
      <div data-shift-to className="absolute inset-0">
        <ModularScene palette={to} animate={false} className="h-full w-full" />
      </div>
      <GeometricMesh variant="band" tone="hero" className="z-[2]" />
    </div>
  );
}
