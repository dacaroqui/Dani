import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * Costura viva entre Dani (papel) y el cierre (degradado violeta-verde).
 * La red converge hacia el centro inferior, ya apuntando al CTA.
 */
export function MeshSeam() {
  return (
    <div
      className="grain relative h-[132px] overflow-hidden md:h-[176px]"
      aria-hidden
    >
      <div className="absolute inset-0 bg-brand-paper" />
      <div className="gradient-estado absolute inset-x-0 bottom-0 h-[70%]" />
      <span data-mesh-origin className="absolute bottom-[28%] left-1/2 h-2 w-2 -translate-x-1/2" />
      <GeometricMesh variant="converge" tone="gradient" className="z-[2]" />
    </div>
  );
}
