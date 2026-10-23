import type { ReactNode } from "react";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { GeometricMesh } from "@/components/site/geometric-mesh";

/**
 * Layout de la home nueva: tema de marca claro bajo `.brand` (las páginas
 * internas conservan el suyo). Footer reutilizado sobre patrón quieto.
 * La constelación viva cubre todo el viewport, detrás del contenido.
 */
export function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="brand relative min-h-svh overflow-x-clip">
      <GeometricMesh className="fixed inset-0 z-[15]" />
      <Nav />
      {children}
      <div className="pattern-quiet relative z-20 border-t border-brand-violet/15 bg-brand-paper">
        <Footer />
      </div>
    </div>
  );
}
