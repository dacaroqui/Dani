import { useEffect, useId, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { GREEN_GRADIENT, type FamilyName } from "@/lib/brand";
import { FamilyGradientDefs, familyFill } from "@/components/home/brand/ondas";
import { cn } from "@/lib/utils";

/**
 * Composición modular aprobada: columnas verticales con semicírculos y
 * círculos que forman la figura. Las cápsulas sueltas (pills flotantes
 * encima de las columnas) no se pintan. El grano lo aporta `.grain`.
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

export type ModularPalette = "full" | "greens" | "violets";

const COLUMN_FAMILIES: Record<ModularPalette, [FamilyName, FamilyName, FamilyName]> = {
  full: ["lavender", "mint", "green"],
  greens: ["mint", "green", "mint"],
  violets: ["lavender", "violet", "lavender"],
};

const SEMI_FAMILY: Record<ModularPalette, FamilyName> = {
  full: "violet",
  greens: "green",
  violets: "violet",
};

export function ModularScene({
  className,
  animate = true,
  palette = "full",
}: {
  className?: string | undefined;
  animate?: boolean;
  palette?: ModularPalette;
}) {
  const gradId = useId().replace(/[:]/g, "");
  const famId = useId().replace(/[:]/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const cols = COLUMN_FAMILIES[palette];
  const semi = SEMI_FAMILY[palette];

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    const { gsap } = gsapClient();
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tweens: gsap.core.Tween[] = [];
      tweens.push(
        gsap.fromTo(
          q("[data-mod-col]"),
          { yPercent: 14, opacity: 0 },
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
      tweens.push(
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
      viewBox="0 0 120 60"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block", className)}
      aria-hidden
    >
      <GreenGradientDefs id={gradId} />
      <FamilyGradientDefs idPrefix={famId} />
      <rect data-mod-col x="0" y="0" width="55" height="60" fill={familyFill(famId, cols[0])} />
      <rect data-mod-col x="55" y="0" width="21" height="60" fill={familyFill(famId, cols[1])} />
      <rect data-mod-col x="76" y="0" width="44" height="60" fill={familyFill(famId, cols[2])} />
      <path
        data-mod-shape
        data-mod-breathe
        d="M 4 60 A 30 30 0 0 1 64 60 Z"
        fill={familyFill(famId, semi)}
        style={SHAPE_STYLE}
      />
      <circle
        data-mod-shape
        data-mod-breathe
        cx="-4"
        cy="15"
        r="24"
        fill={`url(#${gradId})`}
        style={SHAPE_STYLE}
      />
      <circle
        data-mod-shape
        data-mod-breathe
        cx="63"
        cy="22"
        r="11"
        fill={`url(#${gradId})`}
        style={SHAPE_STYLE}
      />
      <circle
        data-mod-shape
        cx="102"
        cy="54"
        r="15"
        fill={familyFill(famId, "paper")}
        style={SHAPE_STYLE}
      />
    </svg>
  );
}

const CARD_FAMILIES: readonly FamilyName[] = ["lavender", "mint", "green", "violet"];

export const modularCardFamily = (i: number): FamilyName =>
  CARD_FAMILIES[((i % 4) + 4) % 4] as FamilyName;

export const modularCardCrest = (i: number): FamilyName =>
  CARD_FAMILIES[(((i + 1) % 4) + 4) % 4] as FamilyName;

/**
 * Columna-tarjeta IMV: fondo plano coronado por la cresta (semicírculo)
 * del color vecino. En hover la cresta cae dejando su rastro: el
 * rectángulo del diámetro crece desde el borde superior al mismo ritmo
 * que baja el semicírculo, una gota continua sin hueco.
 */
export function ModularCardTile({
  family,
  crest,
  className,
}: {
  family: FamilyName;
  crest: FamilyName;
  className?: string | undefined;
}) {
  const idPrefix = useId().replace(/[:]/g, "");
  return (
    <svg
      viewBox="0 0 100 120"
      preserveAspectRatio="none"
      className={cn("block", className)}
      aria-hidden
    >
      <FamilyGradientDefs idPrefix={idPrefix} />
      <rect x="0" y="0" width="100" height="120" fill={familyFill(idPrefix, family, true)} />
      <rect
        x="24"
        y="0"
        width="52"
        height="11"
        fill={familyFill(idPrefix, crest)}
        className="origin-top scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100"
        style={{ transformBox: "fill-box" }}
      />
      <path
        d="M 24 0 A 26 26 0 0 0 76 0 Z"
        fill={familyFill(idPrefix, crest)}
        className="transition-transform duration-500 ease-out group-hover:translate-y-[42%]"
        style={{ transformBox: "fill-box" }}
      />
    </svg>
  );
}
