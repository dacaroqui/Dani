import { useEffect, useId, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { BRAND, GREEN_GRADIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Composición modular: pieza de marca aprobada. Retícula de dos o tres
 * columnas verticales de color (lavanda, verde claro, verde oscuro) y sobre
 * ella grandes semicírculos, círculos y cápsulas en degradado de verde,
 * junto a un círculo blanco roto. Plana, con el grano de impresión del
 * sistema (lo aporta `.grain` en el contenedor).
 *
 * Las formas llevan data-atributos para que las coreografías (hero,
 * secciones) las animen: círculos que entran, formas que morfan, columnas
 * que se desplazan. Con `animate` la escena se anima sola al entrar en
 * viewport; sin movimiento el marcado ya es la pieza completa.
 */

export function GreenGradientDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        {GREEN_GRADIENT.map((s) => (
          <stop key={s.offset} offset={s.offset} stopColor={s.color} />
        ))}
      </linearGradient>
    </defs>
  );
}

const SHAPE_STYLE = { transformBox: "fill-box", transformOrigin: "center" } as const;

export function ModularScene({
  className,
  animate = true,
  variant = "wide",
}: {
  className?: string | undefined;
  animate?: boolean;
  /** wide: banda panorámica 2:1 (paneles de sección). square: cuadrada. */
  variant?: "wide" | "square";
}) {
  const gradId = useId().replace(/[:]/g, "");
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tweens: gsap.core.Tween[] = [];
      // Entrada: las columnas bajan escalonadas y las formas entran.
      tweens.push(
        gsap.fromTo(
          q("[data-mod-col]"),
          { yPercent: -14, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: "power1.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        ),
        gsap.fromTo(
          q("[data-mod-shape]"),
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "back.out(1.5)",
            scrollTrigger: { trigger: el, start: "top 82%" },
          },
        ),
      );
      // Deriva con el scroll: cada columna y forma a su ritmo.
      q("[data-mod-col]").forEach((col, i) => {
        tweens.push(
          gsap.fromTo(
            col,
            { yPercent: 0 },
            {
              yPercent: -4 - i * 3,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          ),
        );
      });
      // Vaivén propio: la cápsula rota y los círculos respiran.
      tweens.push(
        gsap.to(q("[data-mod-capsule]"), {
          rotation: 5,
          duration: 6.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        }),
        gsap.to(q("[data-mod-breathe]"), {
          scale: 1.03,
          duration: 5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.9,
        }),
      );
      return () => {
        for (const t of tweens) {
          t.scrollTrigger?.kill();
          t.kill();
        }
      };
    });
    return () => mm.revert();
  }, [animate]);

  return (
    <svg
      ref={ref}
      viewBox={variant === "wide" ? "0 0 120 60" : "0 0 60 60"}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block", className)}
      aria-hidden
    >
      <GreenGradientDefs id={gradId} />
      {variant === "wide" ? (
        <>
          {/* Retícula de tres columnas. */}
          <rect data-mod-col x="0" y="0" width="55" height="60" fill={BRAND.lavender} />
          <rect data-mod-col x="55" y="0" width="21" height="60" fill={BRAND.mint} />
          <rect data-mod-col x="76" y="0" width="44" height="60" fill={BRAND.green} />
          {/* Gran semicírculo violeta que sube desde el borde inferior. */}
          <path
            data-mod-shape
            data-mod-breathe
            d="M 4 60 A 30 30 0 0 1 64 60 Z"
            fill={BRAND.violet}
            style={SHAPE_STYLE}
          />
          {/* Círculo grande en degradado entrando por la izquierda. */}
          <circle
            data-mod-shape
            data-mod-breathe
            cx="-4"
            cy="15"
            r="24"
            fill={`url(#${gradId})`}
            style={SHAPE_STYLE}
          />
          {/* Círculo medio en degradado. */}
          <circle
            data-mod-shape
            data-mod-breathe
            cx="63"
            cy="22"
            r="11"
            fill={`url(#${gradId})`}
            style={SHAPE_STYLE}
          />
          {/* Cápsula en degradado sobre la columna verde. */}
          <rect
            data-mod-shape
            data-mod-capsule
            x="86"
            y="6"
            width="11"
            height="24"
            rx="5.5"
            fill={`url(#${gradId})`}
            style={{ ...SHAPE_STYLE, transform: "rotate(-7deg)" }}
          />
          {/* Círculo blanco roto, abajo a la derecha. */}
          <circle data-mod-shape cx="102" cy="54" r="15" fill={BRAND.paper} style={SHAPE_STYLE} />
        </>
      ) : (
        <>
          <rect data-mod-col x="0" y="0" width="28" height="60" fill={BRAND.lavender} />
          <rect data-mod-col x="28" y="0" width="11" height="60" fill={BRAND.mint} />
          <rect data-mod-col x="39" y="0" width="21" height="60" fill={BRAND.green} />
          <path
            data-mod-shape
            data-mod-breathe
            d="M 8 60 A 22 22 0 0 1 52 60 Z"
            fill={BRAND.violet}
            style={SHAPE_STYLE}
          />
          <circle
            data-mod-shape
            data-mod-breathe
            cx="-2"
            cy="13"
            r="17"
            fill={`url(#${gradId})`}
            style={SHAPE_STYLE}
          />
          <circle
            data-mod-shape
            data-mod-breathe
            cx="33"
            cy="18"
            r="8"
            fill={`url(#${gradId})`}
            style={SHAPE_STYLE}
          />
          <rect
            data-mod-shape
            data-mod-capsule
            x="45"
            y="4"
            width="8"
            height="17"
            rx="4"
            fill={`url(#${gradId})`}
            style={{ ...SHAPE_STYLE, transform: "rotate(-7deg)" }}
          />
          <circle data-mod-shape cx="51" cy="52" r="10" fill={BRAND.paper} style={SHAPE_STYLE} />
        </>
      )}
    </svg>
  );
}

/**
 * Marca pequeña de la composición modular (iconos de tarjeta y acentos
 * institucionales): círculo en degradado, semicírculo violeta y punto
 * blanco roto. La animación de hover la da el contenedor.
 */
export function ModularGlyph({
  className,
  onDark = false,
}: {
  className?: string | undefined;
  onDark?: boolean;
}) {
  const gradId = useId().replace(/[:]/g, "");
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <GreenGradientDefs id={gradId} />
      <circle cx="20" cy="19" r="15" fill={`url(#${gradId})`} />
      <path d="M 14 48 A 14 14 0 0 1 42 48 Z" fill={BRAND.violet} />
      <circle cx="39" cy="13" r="6.5" fill={onDark ? BRAND.mint : BRAND.paper} />
    </svg>
  );
}
