import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";
import { useReveal } from "@/hooks/use-reveal";
import { Modulo } from "@/components/home/modulo";
import { tonosMenta, tonosVerde } from "@/components/home/tonos";

/**
 * Cierre: degradado de transición entre estados, la invitación grande y
 * módulos que solo se deforman cuando el cursor los empuja.
 */
export function Cta() {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: revealRef, visible } = useReveal<HTMLElement>(0.25);
  usePointerTilt(sectionRef);

  return (
    <section
      ref={(el) => {
        sectionRef.current = el;
        revealRef.current = el;
      }}
      aria-label="Hablemos"
      className="grain gradient-estado relative overflow-hidden text-brand-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <span data-tilt className="absolute top-[14%] right-[10%] block">
          <Modulo behavior="curva" tones={tonosMenta} className="h-20 w-20 rotate-6" />
        </span>
        <span data-tilt className="absolute bottom-[12%] left-[7%] block">
          <Modulo behavior="pliegue" tones={tonosVerde} className="h-16 w-16 -rotate-3" />
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
        <div className="reveal" data-visible={visible}>
          <h2 className="font-titulo max-w-[16ch] text-[10.5vw] leading-[1.02] md:text-[5.4vw]">
            Cuéntame qué interacción quieres cambiar.
          </h2>
          <p className="mt-8 max-w-lg text-lg font-medium text-brand-paper/85 md:text-2xl">
            Empecemos por una conversación.
          </p>
          <Link
            to="/contacto"
            className="group mt-12 inline-flex items-center gap-4 rounded-xl bg-brand-mint px-10 py-5 text-base font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
          >
            Hablemos
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
