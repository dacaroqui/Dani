import { useEffect, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";
import { Modulo, type ModuloBehavior } from "@/components/home/modulo";
import { cn } from "@/lib/utils";

type Tones = { base: string; light: string; dark: string };

/**
 * Teselado que fluye con el scroll: una tira de módulos repetidos que se
 * desplaza lateralmente porque el usuario baja la página. Los módulos
 * cercanos al cursor se deforman (uso de usePointerTilt).
 * Progresión legible incluso estática: la tira va de cerrado a abierto;
 * en curva se abre expandiendo, en pliegue desplegando la cara.
 * Imperfección con regla: la tira va rotada -1.6grados y los módulos
 * alternan altura.
 */
export function TiraModulos({
  behavior,
  tones,
  count = 12,
  reverse = false,
  className,
}: {
  behavior: ModuloBehavior;
  tones: Tones;
  count?: number;
  reverse?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerTilt(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = el.querySelector("[data-track]");
      if (!track) return;
      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -9 : 0 },
        {
          xPercent: reverse ? 0 : -9,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, [reverse]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("overflow-hidden", className)}
      style={{ transform: "rotate(-1.6deg)" }}
    >
      <div data-track className="flex w-max items-center gap-5 py-4 will-change-transform">
        {Array.from({ length: count }, (_, i) => {
          const prog = count > 1 ? i / (count - 1) : 0;
          const transform =
            behavior === "curva"
              ? `rotate(${(-8 + prog * 16).toFixed(2)}deg) scale(${(0.85 + prog * 0.25).toFixed(3)})`
              : `rotate3d(1, 1, 0, ${(34 - prog * 34).toFixed(2)}deg)`;
          return (
            <span
              key={i}
              data-tilt
              className="block shrink-0"
              style={{ marginTop: i % 2 === 0 ? 0 : 14 }}
            >
              <Modulo
                behavior={behavior}
                tones={tones}
                className="h-14 w-14 md:h-16 md:w-16"
                style={{ transform }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
