import { useEffect, useId, useRef } from "react";
import { gsapClient } from "@/lib/gsap";
import { GREEN_GRADIENT, type FamilyName } from "@/lib/brand";
import { FamilyGradientDefs, familyFill } from "@/components/home/brand/ondas";
import { cn } from "@/lib/utils";

/**
 * Composición modular: solo las columnas verticales de color. Las cápsulas,
 * bolitas y semicírculos salieron del lenguaje. El grano lo aporta `.grain`.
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

export type ModularPalette = "full" | "greens" | "violets";

const COLUMN_FAMILIES: Record<ModularPalette, [FamilyName, FamilyName, FamilyName]> = {
  full: ["lavender", "mint", "green"],
  greens: ["mint", "green", "mint"],
  violets: ["lavender", "violet", "lavender"],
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
  const famId = useId().replace(/[:]/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const cols = COLUMN_FAMILIES[palette];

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
      <FamilyGradientDefs idPrefix={famId} />
      <rect data-mod-col x="0" y="0" width="55" height="60" fill={familyFill(famId, cols[0])} />
      <rect data-mod-col x="55" y="0" width="21" height="60" fill={familyFill(famId, cols[1])} />
      <rect data-mod-col x="76" y="0" width="44" height="60" fill={familyFill(famId, cols[2])} />
    </svg>
  );
}

const CARD_FAMILIES: readonly FamilyName[] = ["lavender", "mint", "green", "violet"];

export const modularCardFamily = (i: number): FamilyName =>
  CARD_FAMILIES[((i % 4) + 4) % 4] as FamilyName;

export const modularCardCrest = (i: number): FamilyName =>
  CARD_FAMILIES[(((i + 1) % 4) + 4) % 4] as FamilyName;

const BAR_SETS = [
  [38, 72, 48, 86, 56, 64],
  [64, 42, 80, 50, 74, 46],
  [52, 78, 44, 68, 88, 54],
  [70, 46, 62, 84, 40, 76],
] as const;

/**
 * Columna-tarjeta IMV: fondo plano con degradado y un juego de barras
 * verticales de distinta altura. En hover las barras crecen, sin crestas
 * ni cápsulas.
 */
export function ModularCardTile({
  family,
  crest,
  className,
}: {
  family: FamilyName;
  crest?: FamilyName;
  className?: string | undefined;
}) {
  const idPrefix = useId().replace(/[:]/g, "");
  const bars = BAR_SETS[CARD_FAMILIES.indexOf(family)] ?? BAR_SETS[0];
  const accent = crest ?? modularCardCrest(CARD_FAMILIES.indexOf(family));

  return (
    <svg
      viewBox="0 0 100 120"
      preserveAspectRatio="none"
      className={cn("block", className)}
      aria-hidden
    >
      <FamilyGradientDefs idPrefix={idPrefix} />
      <rect x="0" y="0" width="100" height="120" fill={familyFill(idPrefix, family, true)} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={10 + i * 14}
          y={8}
          width="5"
          height={h * 0.42}
          fill={familyFill(idPrefix, accent)}
          className="origin-top transition-transform duration-500 ease-out group-hover:scale-y-[1.55]"
          style={{ transformBox: "fill-box", transitionDelay: `${i * 40}ms` }}
        />
      ))}
    </svg>
  );
}
