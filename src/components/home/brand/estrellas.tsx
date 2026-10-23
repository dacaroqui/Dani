import { useId } from "react";
import { FamilyGradientDefs, familyFill } from "@/components/home/brand/ondas";
import { GeometricMesh } from "@/components/site/geometric-mesh";
import { cn } from "@/lib/utils";
import type { FamilyName } from "@/lib/brand";

/**
 * Banda de Interactions in English: planos y columnas de la paleta, con
 * la malla tenue encima. Sin teselado de la estrella.
 */

const COLS: { x: number; w: number; family: FamilyName }[] = [
  { x: 0, w: 28, family: "mint" },
  { x: 28, w: 14, family: "green" },
  { x: 42, w: 22, family: "lavender" },
  { x: 64, w: 10, family: "paper" },
  { x: 74, w: 26, family: "violet" },
];

export function EstrellasPanel({ className }: { className?: string | undefined }) {
  const famId = useId().replace(/[:]/g, "");

  return (
    <div className={cn("relative overflow-hidden", className)} aria-hidden>
      <svg
        viewBox="0 0 1600 400"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <FamilyGradientDefs idPrefix={famId} />
        {COLS.map((col) => (
          <rect
            key={col.x}
            x={`${col.x}%`}
            y="0"
            width={`${col.w}%`}
            height="400"
            fill={familyFill(famId, col.family, true)}
          />
        ))}
      </svg>
      {COLS.map((col) => (
        <div
          key={`mesh-${col.x}`}
          data-mesh-surface={col.family}
          className="absolute inset-y-0"
          style={{ left: `${col.x}%`, width: `${col.w}%` }}
        />
      ))}
      <GeometricMesh variant="band" tone="hero" />
    </div>
  );
}
